import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { environment } from '../../environments/environment';
import { GalleryImage, JugEvent } from '../interfaces/event';

/** Shown when an event has no image, or its image cannot be loaded. */
const PLACEHOLDER_IMAGE = '/iduke/iduke-256.png';

/** How the first bytes of each image type look as Base64 text. */
const BASE64_STARTS: [start: string, type: string][] = [
  ['/9j/', 'image/jpeg'],
  ['iVBORw0KGgo', 'image/png'],
  ['UklGR', 'image/webp'],
];

function thumbnailUrl(base64: string | null): string | null {
  const type = base64 && BASE64_STARTS.find(([start]) => base64.startsWith(start))?.[1];
  return type ? `data:${type};base64,${base64}` : null;
}

/** How event values are shown, shared by the event card and the event page. */
@Injectable({ providedIn: 'root' })
export class EventDisplayService {
  readonly placeholder = PLACEHOLDER_IMAGE;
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

  /** The thumbnail, else the first gallery image, else null. */
  image(event: JugEvent, gallery: GalleryImage[] = []): string | null {
    return thumbnailUrl(event.thumbnail) ?? (gallery.length ? this.galleryUrl(gallery[0]) : null);
  }

  galleryUrl(image: GalleryImage): string {
    return `${environment.GALLERY_API_URL}/${image.id}/content`;
  }

  usePlaceholder(error: Event): void {
    const image = error.target as HTMLImageElement;
    if (!image.src.endsWith(PLACEHOLDER_IMAGE)) image.src = PLACEHOLDER_IMAGE;
  }

  private get locale(): string {
    return this.translate.currentLang === 'en' ? 'en-US' : 'fa-IR';
  }
}
