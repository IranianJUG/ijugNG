import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { httpInterceptor } from '../../../http.interceptor';
import { EventType } from '../../../interfaces/event';
import { ImageResizeService } from '../../../services/image-resize.service';
import { AddEventComponent } from './add-event.component';

const MEETUP: EventType = { id: 7, name: 'Meetup', code: 'MEETUP' };

describe('AddEventComponent', () => {
  let http: HttpTestingController;

  function open(types: EventType[] = [MEETUP]) {
    TestBed.configureTestingModule({
      imports: [AddEventComponent, TranslateModule.forRoot()],
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([httpInterceptor])),
        provideHttpClientTesting(),
        { provide: ImageResizeService, useValue: { shrink: (file: File) => of(file) } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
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
    return { fixture, page, navigate, type, fillRequired, save: () => click('button[type=submit]'), click };
  }

  const createRequest = () => http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/api/v1/events'));

  it('sends the event, with empty optional fields as null, and goes to the table', () => {
    const { navigate, fillRequired, save } = open();
    fillRequired();
    save();

    const request = createRequest();
    expect(request.request.body).toEqual({
      subject: 'Java 25', code: 'JUG-1', eventTypeId: 7,
      startDate: new Date('2027-01-01T10:00').toISOString(), endDate: new Date('2027-01-01T12:00').toISOString(),
      address: null, linkGoogleMap: null, price: null, capacity: null, remainingCapacity: null,
      paymentEventId: null, payable: false, description: null, thumbnail: null,
    });
    request.flush({ id: 3, code: 'JUG-1', thumbnail: '/9j/4A==' });
    expect(navigate).toHaveBeenCalledOnceWith(['/admin/events'], {
      state: { created: { id: 3, code: 'JUG-1', thumbnail: null } },
    });
  });

  it('sends tickets, with all seats left', () => {
    const { type, fillRequired, save } = open();
    fillRequired();
    type('price', '2500000');
    type('paymentEventId', '12');
    type('capacity', '100');
    save();

    expect(createRequest().request.body).toEqual(
      jasmine.objectContaining({
        price: 2500000, capacity: 100, remainingCapacity: 100, paymentEventId: 12, payable: true,
      }),
    );
  });

  describe('thumbnail', () => {
    const image = (type = 'image/png', size = 10) => new File([new Uint8Array(size)], 'cover.png', { type });
    const TEN_ZERO_BYTES = 'AAAAAAAAAAAAAA==';

    function choose({ fixture, page }: ReturnType<typeof open>, file: File) {
      const input = page.querySelector<HTMLInputElement>('#thumbnail')!;
      const files = new DataTransfer();
      files.items.add(file);
      input.files = files.files;
      input.dispatchEvent(new Event('change'));
      fixture.detectChanges();
    }

    /** Reading the thumbnail takes a moment, so the request is not there right after saving. */
    async function createRequestWithThumbnail() {
      for (let i = 0; i < 100; i++) {
        const [request] = http.match((r) => r.method === 'POST' && r.url.endsWith('/api/v1/events'));
        if (request) return request;
        await new Promise((resolve) => setTimeout(resolve, 10));
      }
      throw new Error('The event was not sent');
    }

    it('is sent as Base64 text, also when saving again after an error', async () => {
      const form = open();
      form.fillRequired();
      choose(form, image());
      expect(form.page.querySelector('img')?.src).toMatch(/^blob:/);
      form.save();

      const failed = await createRequestWithThumbnail();
      expect(failed.request.body.thumbnail).toBe(TEN_ZERO_BYTES);
      failed.flush(null, { status: 409, statusText: 'Conflict' });
      form.fixture.detectChanges(); // enables the save button again

      form.type('code', 'JUG-2');
      form.save();
      const retried = await createRequestWithThumbnail();
      expect(retried.request.body.thumbnail).toBe(TEN_ZERO_BYTES);
      retried.flush({ code: 'JUG-2', eventType: MEETUP });
      expect(form.navigate).toHaveBeenCalledTimes(1);
      http.verify();
    });

    it('must be of a known type and not too large', () => {
      const form = open();
      form.fillRequired();
      for (const file of [image('image/svg+xml'), image('image/png', 5 * 1024 * 1024 + 1)]) {
        choose(form, file);
        form.save();
        expect(form.page.querySelector('#thumbnail-error')).not.toBeNull();
        expect(form.page.querySelector('img')).toBeNull();
      }
      http.verify();
    });

    it('is marked when the API rejects it, and can be removed', async () => {
      const form = open();
      form.fillRequired();
      choose(form, image());
      form.save();
      (await createRequestWithThumbnail()).flush(
        { errors: [{ field: 'thumbnail', message: '' }] },
        { status: 400, statusText: 'Bad Request' },
      );
      form.fixture.detectChanges();
      expect(form.page.querySelector('#thumbnail-error')).not.toBeNull();

      [...form.page.querySelectorAll('button')].find((b) => b.textContent?.includes('admin.removeImage'))!.click();
      form.save();
      expect(createRequest().request.body.thumbnail).toBeNull();
    });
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
