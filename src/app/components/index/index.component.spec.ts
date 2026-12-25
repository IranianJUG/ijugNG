import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { httpInterceptor } from '../../http.interceptor';
import { JugEvent } from '../../interfaces/event';
import { IndexComponent } from './index.component';

describe('IndexComponent recent events', () => {
  function create() {
    TestBed.configureTestingModule({
      imports: [IndexComponent, TranslateModule.forRoot()],
      providers: [provideRouter([]), provideHttpClient(withInterceptors([httpInterceptor])), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(IndexComponent);
    fixture.detectChanges();
    const request = TestBed.inject(HttpTestingController).expectOne((r) => r.url.endsWith('/api/v1/events'));
    return { fixture, page: fixture.nativeElement as HTMLElement, request };
  }

  it('shows the three latest events', () => {
    const { fixture, page, request } = create();
    expect(request.request.params.get('size')).toBe('3');
    expect(request.request.params.get('sort')).toBe('-startDate');

    const event = (id: number) => ({
      id, subject: `Event ${id}`, code: `E-${id}`, startDate: '2027-01-01T10:00:00Z', endDate: '2027-01-01T12:00:00Z',
      eventType: { id: 1, name: 'Meetup', code: 'MEETUP' }, thumbnail: null,
    }) as unknown as JugEvent;
    request.flush({ items: [event(3), event(2), event(1)] });
    fixture.detectChanges();

    const titles = [...page.querySelectorAll('app-event-card h2')].map((title) => title.textContent?.trim());
    expect(titles).toEqual(['Event 3', 'Event 2', 'Event 1']);
  });

  it('says when there are no events', () => {
    const { fixture, page, request } = create();
    request.flush({ items: [] });
    fixture.detectChanges();
    expect(page.textContent).toContain('home.noRecentEvents');
  });

  it('stays on the page without an alert when the event API is unavailable', () => {
    const alert = spyOn(window, 'alert');
    const { fixture, page, request } = create();
    const navigate = spyOn(TestBed.inject(Router), 'navigateByUrl');
    request.flush(null, { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    expect(page.textContent).toContain('errors.requestFailed');
    expect(alert).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
  });
});
