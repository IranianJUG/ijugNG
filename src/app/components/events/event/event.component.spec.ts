import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { EventComponent } from './event.component';
import { GalleryImage, JugEvent } from '../../../interfaces/event';

const EVENT: JugEvent = {
  id: 1, subject: 'Java 25', code: 'JUG-1', startDate: '2099-01-01T10:00:00Z', endDate: '2099-01-01T12:00:00Z',
  eventType: { id: 1, name: 'Meetup', code: 'MEETUP' }, description: '<b>Hi</b>', address: 'Tehran',
  linkGoogleMap: 'https://maps.app.goo.gl/x', price: 2500000, capacity: 100, remainingCapacity: 40,
  thumbnail: null, paymentEventId: 12,
};
const IMAGES: GalleryImage[] = [5, 4].map((id) => ({ id, fileName: `${id}.png`, contentType: 'image/png', fileSize: 9 }));

describe('EventComponent', () => {
  let http: HttpTestingController;

  function open(event: JugEvent | null, images: GalleryImage[] | null = []) {
    TestBed.configureTestingModule({
      imports: [EventComponent, TranslateModule.forRoot()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(EventComponent);
    fixture.componentRef.setInput('code', 'JUG-1');
    fixture.detectChanges();
    http
      .expectOne((r) => r.url.endsWith('/api/v1/events/code/JUG-1'))
      .flush(event, event ? {} : { status: 404, statusText: 'Not Found' });
    if (event) {
      const gallery = http.expectOne((r) => r.url.endsWith('/api/gallery'));
      expect(gallery.request.params.get('eventCode')).toBe(event.code);
      expect(gallery.request.params.get('eventID')).toBe(String(event.id));
      gallery.flush(images, images ? {} : { status: 500, statusText: 'error' });
    }
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    return { fixture, page, buy: page.querySelector<HTMLButtonElement>('button.btn-secondary') };
  }

  it('shows the details, gallery and map link, with the description as plain text', () => {
    const { page } = open(EVENT, IMAGES);

    expect(page.querySelector('h1')?.textContent).toContain('Java 25');
    expect(page.textContent).toContain('<b>Hi</b>');
    expect(page.querySelector('a[target=_blank]')?.getAttribute('href')).toBe('https://maps.app.goo.gl/x');
    const images = [...page.querySelectorAll('app-carousel img')].map((image) => image.getAttribute('src'));
    expect(images[0]).toMatch(/\/api\/gallery\/5\/content$/);
    expect(page.querySelector('article img')?.getAttribute('src')).toBe(images[0]!);
  });

  it('uses the thumbnail as the large image', () => {
    const { page } = open({ ...EVENT, thumbnail: '/9j/4A==' }, IMAGES);
    expect(page.querySelector('article img')?.getAttribute('src')).toBe('data:image/jpeg;base64,/9j/4A==');
  });

  it('still shows the event when the gallery cannot be loaded', () => {
    const { page } = open(EVENT, null);
    expect(page.querySelector('h1')?.textContent).toContain('Java 25');
    expect(page.querySelector('app-carousel')).toBeNull();
  });

  it('buys with the payment id, once per click, and reports success', () => {
    const alert = spyOn(window, 'alert');
    const { fixture, buy } = open(EVENT);
    buy!.click();
    buy!.click();

    http.expectOne((r) => r.url.endsWith('/smartis/event/12/1'))
      .flush({ success: true, data: { pay_status: true, payment_id: 'p' } });
    fixture.detectChanges();

    expect(alert).toHaveBeenCalledOnceWith('errors.purchaseSuccess');
    expect(buy!.disabled).toBeFalse();
  });

  it('reports a failed purchase', () => {
    const alert = spyOn(window, 'alert');
    open(EVENT).buy!.click();
    http.expectOne((r) => r.url.endsWith('/smartis/event/12/1')).flush({ success: false });

    expect(alert).toHaveBeenCalledOnceWith('errors.purchaseFailed');
  });

  const notBuyable: [string, Partial<JugEvent>][] = [
    ['it is not on sale', { price: null }],
    ['it is sold out', { remainingCapacity: 0 }],
    ['it has no payment id', { paymentEventId: null }],
  ];
  for (const [reason, change] of notBuyable) {
    it(`disables buying when ${reason}`, () => {
      expect(open({ ...EVENT, ...change }).buy!.disabled).toBeTrue();
    });
  }

  it('hides buying after the event, but not on the day itself', () => {
    const { page, buy } = open({ ...EVENT, startDate: '2020-01-01T10:00:00Z', endDate: '2020-01-01T12:00:00Z' });
    expect(buy).toBeNull();
    expect(page.textContent).toContain('event.expired');

    TestBed.resetTestingModule();
    const inOneHour = new Date(Date.now() + 3_600_000).toISOString();
    expect(open({ ...EVENT, startDate: inOneHour, endDate: inOneHour }).buy!.disabled).toBeFalse();
  });

  it('says when the event cannot be loaded', () => {
    expect(open(null).page.textContent).toContain('event.notFound');
  });
});
