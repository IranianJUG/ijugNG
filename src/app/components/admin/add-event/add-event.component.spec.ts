import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { httpInterceptor } from '../../../http.interceptor';
import { EventType } from '../../../interfaces/event';
import { AddEventComponent } from './add-event.component';

const MEETUP: EventType = { id: 7, name: 'Meetup', code: 'MEETUP' };

describe('AddEventComponent', () => {
  let http: HttpTestingController;

  function open(types: EventType[] = [MEETUP]) {
    TestBed.configureTestingModule({
      imports: [AddEventComponent, TranslateModule.forRoot()],
      providers: [provideRouter([]), provideHttpClient(withInterceptors([httpInterceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(AddEventComponent);
    fixture.detectChanges();
    http.expectOne((r) => r.url.endsWith('/event-types')).flush({ items: types });
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const type = (id: string, value: string) => {
      const input = page.querySelector<HTMLInputElement>('#' + id)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    const click = (selector: string) => {
      page.querySelector<HTMLButtonElement>(selector)!.click();
      fixture.detectChanges();
    };
    const fillRequired = () => {
      type('subject', ' Java 25 ');
      type('code', 'JUG-1');
      type('startDate', '2027-01-01T10:00');
      type('endDate', '2027-01-01T12:00');
    };
    return { fixture, page, type, fillRequired, save: () => click('button[type=submit]'), click };
  }

  const createRequest = () => http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/api/v1/events'));

  it('sends the event, with empty optional fields as null', () => {
    const { fixture, page, fillRequired, save } = open();
    fillRequired();
    save();

    const request = createRequest();
    expect(request.request.body).toEqual({
      subject: 'Java 25', code: 'JUG-1', eventTypeId: 7,
      startDate: new Date('2027-01-01T10:00').toISOString(), endDate: new Date('2027-01-01T12:00').toISOString(),
      address: null, linkGoogleMap: null, price: null, capacity: null, remainingCapacity: null,
      paymentEventId: null, description: null, gallery: [],
    });
    request.flush({ code: 'JUG-1', eventType: MEETUP });
    fixture.detectChanges();

    expect(page.querySelector('[role=status] a')?.getAttribute('href')).toBe('/events/JUG-1');
    expect(page.querySelector<HTMLInputElement>('#subject')!.value).toBe('');
    expect(page.querySelectorAll('.error').length).toBe(0);
  });

  it('sends tickets, with all seats left, and one image per line', () => {
    const { type, fillRequired, save } = open();
    fillRequired();
    type('price', '0');
    type('capacity', '100');
    type('gallery', 'events/a.jpg\n\n https://example.com/b.jpg \n');
    save();

    expect(createRequest().request.body).toEqual(
      jasmine.objectContaining({
        price: 0, capacity: 100, remainingCapacity: 100, gallery: ['events/a.jpg', 'https://example.com/b.jpg'],
      }),
    );
  });

  it('marks missing fields and sends nothing', () => {
    const { page, save } = open();
    save();
    for (const id of ['subject', 'code', 'startDate', 'endDate']) {
      expect(page.querySelector(`#${id}-error`)).withContext(id).not.toBeNull();
    }
    http.verify();
  });

  it('rejects an end before the start, also when the start is changed last', () => {
    const { fixture, page, type, fillRequired, save } = open();
    fillRequired();
    type('startDate', '2027-01-02T10:00');
    save();
    expect(page.querySelector('#endDate-error')).not.toBeNull();

    type('startDate', '2027-01-01T12:00');
    fixture.detectChanges();
    expect(page.querySelector('#endDate-error')).toBeNull();
    http.verify();
  });

  it('shows a code that is already used, and keeps the input', () => {
    const alert = spyOn(window, 'alert');
    const { fixture, page, fillRequired, save } = open();
    fillRequired();
    save();
    createRequest().flush({ status: 409 }, { status: 409, statusText: 'Conflict' });
    fixture.detectChanges();

    expect(page.querySelector('#code-error')?.textContent).toContain('codeTaken');
    expect(page.querySelector<HTMLInputElement>('#subject')!.value).toBe(' Java 25 ');
    expect(alert).not.toHaveBeenCalled();
  });

  it('marks the fields the API rejects', () => {
    const { fixture, page, type, fillRequired, save } = open();
    fillRequired();
    type('linkGoogleMap', 'https://example.com');
    save();
    createRequest().flush(
      { status: 400, errors: [{ field: 'linkGoogleMap', message: 'must be a Google Maps https link' }] },
      { status: 400, statusText: 'Bad Request' },
    );
    fixture.detectChanges();
    expect(page.querySelector('#linkGoogleMap-error')).not.toBeNull();
  });

  it('says when the API cannot be reached', () => {
    const { fixture, page, fillRequired, save } = open();
    fillRequired();
    save();
    createRequest().flush(null, { status: 503, statusText: 'Unavailable' });
    fixture.detectChanges();
    expect(page.querySelector('[role=alert]')?.textContent).toContain('errors.requestFailed');
  });

  it('adds and selects an event type when there is none', () => {
    const { fixture, page, type, fillRequired, save } = open([]);
    type('typeName', 'Workshop');
    type('typeCode', 'WORKSHOP');
    page.querySelector('#typeCode')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/event-types'))
      .flush({ id: 9, name: 'Workshop', code: 'WORKSHOP' });
    fixture.detectChanges();
    expect(page.querySelector('#typeName')).toBeNull();

    fillRequired();
    save();
    expect(createRequest().request.body.eventTypeId).toBe(9);
  });
});
