import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { environment } from '../../environments/environment';
import { JugEvent } from '../interfaces/event';

/** Shown when an event has no image, or its image cannot be loaded. */
const PLACEHOLDER_IMAGE = '/iduke/iduke-256.png';

/** How event values are shown, shared by the event card and the event page. */
@Injectable({ providedIn: 'root' })
export class EventDisplayService {
  private readonly translate = inject(TranslateService);

  hasEnded(event: JugEvent): boolean {
    return new Date(event.endDate).getTime() < Date.now();
  }

  canBuy(event: JugEvent): boolean {
    return (
      !this.hasEnded(event) && event.price != null && event.remainingCapacity !== 0 && event.paymentEventId != null
    );
  }

  price(event: JugEvent): string {
    if (event.price == null) return this.translate.instant('event.notOnSale');
    if (event.price === 0) return this.translate.instant('event.free');
    return new Intl.NumberFormat(this.locale, { style: 'currency', currency: 'IRR' }).format(event.price);
  }

  /** Seats left, such as "40 / 100". */
  capacity(event: JugEvent): string {
    if (event.remainingCapacity == null || event.capacity == null) return this.translate.instant('event.unlimited');
    if (event.remainingCapacity === 0) return this.translate.instant('event.soldOut');
    const number = new Intl.NumberFormat(this.locale);
    return `${number.format(event.remainingCapacity)} / ${number.format(event.capacity)}`;
  }

  cover(event: JugEvent): string {
    return event.gallery.length ? this.imageUrl(event.gallery[0]) : PLACEHOLDER_IMAGE;
  }

  imageUrl(image: string): string {
    return image.startsWith('https://') ? image : environment.IMAGE_URL + image;
  }

  usePlaceholder(error: Event): void {
    const image = error.target as HTMLImageElement;
    if (!image.src.endsWith(PLACEHOLDER_IMAGE)) image.src = PLACEHOLDER_IMAGE;
  }

  private get locale(): string {
    return this.translate.currentLang === 'en' ? 'en-US' : 'fa-IR';
  }
}
