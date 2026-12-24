import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { EventsComponent } from './events.component';
import { JugEvent } from '../../interfaces/event';

function event(id: number): JugEvent {
  return {
    id, subject: `Event ${id}`, code: `E-${id}`, startDate: '2027-01-01T10:00:00Z', endDate: '2027-01-01T12:00:00Z',
    eventType: { id: 1, name: 'Meetup', code: 'MEETUP' }, data: null, description: null, address: null,
    linkGoogleMap: null, price: null, capacity: null, remainingCapacity: null, thumbnail: null, gallery: [], paymentEventId: null,
    createdAt: '', updatedAt: '', version: 0,
  };
}

describe('EventsComponent', () => {
  let fixture: ComponentFixture<EventsComponent>;
  let http: HttpTestingController;

  const answer = (page: number, ids: number[], totalPages: number) => {
    http.expectOne((r) => r.params.get('page') === String(page))
      .flush({ items: ids.map(event), page, size: 12, totalItems: 0, totalPages });
    fixture.detectChanges();
  };
  const titles = () =>
    [...fixture.nativeElement.querySelectorAll('h2')].map((h: HTMLElement) => h.textContent?.trim());
  const button = (): HTMLButtonElement | null => fixture.nativeElement.querySelector('button');

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [EventsComponent, TranslateModule.forRoot()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EventsComponent);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('asks for the latest events first and keeps the API order', () => {
    const request = http.expectOne((r) => r.url.endsWith('/api/v1/events'));
    expect(request.request.params.get('sort')).toBe('-startDate');
    request.flush({ items: [event(3), event(1), event(2)], page: 0, size: 12, totalItems: 3, totalPages: 1 });
    fixture.detectChanges();

    expect(titles()).toEqual(['Event 3', 'Event 1', 'Event 2']);
    expect(fixture.nativeElement.querySelector('app-event-card a').getAttribute('href')).toBe('/events/E-3');
    expect(button()).toBeNull();
  });

  it('adds the next page without repeating events', () => {
    answer(0, [4, 3], 2);
    button()!.click();
    answer(1, [3, 2], 2);

    expect(titles()).toEqual(['Event 4', 'Event 3', 'Event 2']);
    expect(button()).toBeNull();
  });

  it('can retry after a failure', () => {
    http.expectOne(() => true).flush(null, { status: 500, statusText: 'error' });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role=alert]')).not.toBeNull();

    button()!.click();
    answer(0, [1], 1);
    expect(titles()).toEqual(['Event 1']);
  });
});
