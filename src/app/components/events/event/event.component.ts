import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

import * as L from 'leaflet';

import { EventService } from '../../../services/event.service';
import { EventInterface } from '../../../interfaces/event';
import { PersianDatePipe } from '../../../pipes/persian-date.pipe';
import { environment } from '../../../../environments/environment';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';
import { CarouselComponent, CarouselBreakpoint } from '../../../shared/components/carousel/carousel.component';

const imagePrefix = environment.IMAGE_URL;

@Component({
    selector: 'app-event',
    templateUrl: './event.component.html',
    styleUrl: './event.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [CarouselComponent, PersianDatePipe, TranslateModule, RouterLink]
})
export class EventComponent implements OnInit {
  @Input() slug!: string;
  protected readonly imagePrefix = imagePrefix;
  event: EventInterface | undefined;
  isBuyButtonDisabled: boolean = false;
  eventLoading = true;
  galleryContent: string[] = [];

  responsiveOptions: CarouselBreakpoint[] = [
    {
      breakpoint: '1400px',
      numVisible: 2,
      numScroll: 1,
    },
    {
      breakpoint: '1199px',
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: '767px',
      numVisible: 2,
      numScroll: 1,
    },
    {
      breakpoint: '575px',
      numVisible: 1,

      numScroll: 1,
    },
  ];

  constructor(
    private eventService: EventService,
    private httpClient: HttpClient,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.eventService.getOne(this.slug).pipe(finalize(() => this.eventLoading = false)).subscribe((response) => {
      this.event = response.data;

      this.isBuyButtonDisabled =
        this.event?.remain_count === 0 || this.event?.price == null;

      this.loadGallery();
      this.getLocation();
    });
  }

  protected isEventExpired(eventTime: string): boolean {
    if (!eventTime) return false;
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    const eventDate = new Date(eventTime.split(' ')[0]);

    return eventDate <= new Date(todayString);
  }

  protected purchase(eventId: number): void {
    this.httpClient
      .get(`https://api.awscloud.ir/api/smartis/event/${eventId}/1`)
      .subscribe((response: any) => {
        if (response.success) {
          if (response.data.pay_status == false) {
            this.redirectToPaymentPage(response.data.payment_id);
          } else {
            alert(this.translate.instant('errors.purchaseSuccess'));
          }
        } else if (response.message) {
          alert(this.translate.instant('errors.purchaseFailed'));
        } else {
          alert(this.translate.instant('errors.purchaseFailed'));
        }
      });
  }

  private redirectToPaymentPage(paymentId: string): void {
    window.location.replace('https://wallet.smartispay.app/' + paymentId);
    // const url = `https://wallet.smartispay.app/${paymentId}`;
    // this.router.navigateByUrl(url);
  }

  get remainCountMessage(): string {
    const count = this.event?.remain_count;
    const capacity = count === -1
      ? this.translate.instant('event.unlimited')
      : count === 0
        ? this.translate.instant('event.soldOut')
        : new Intl.NumberFormat(this.locale).format(count ?? 0);
    return `${this.translate.instant('event.capacity')}: ${capacity}`;
  }

  get priceMessage(): string {
    const price = this.event?.price;
    const amount = price === 0
      ? this.translate.instant('event.free')
      : price != null
        ? this.formatCurrency(price, 'IRR')
        : '';
    return `${this.translate.instant('event.price')}: ${amount}`;
  }

  private get locale(): string {
    return this.translate.currentLang === 'fa' ? 'fa-IR' : 'en-US';
  }

  private loadGallery(): void {
    if (this.event?.gallery && this.event.gallery.length > 0) {
      this.galleryContent = this.event.gallery;
    } else {
      this.galleryContent = ['default-image.jpg'];
    }
  }

  private getLocation(): void {
    const lat = this.event?.location_lat
      ? parseFloat(this.event.location_lat)
      : 0;
    const lng = this.event?.location_lng
      ? parseFloat(this.event.location_lng)
      : 0;
    const locName = this.event?.location_name
      ? this.event?.location_name
      : this.translate.instant('event.location');

    const map = L.map('map').setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    L.marker([lat, lng]).addTo(map).bindPopup(locName).openPopup();
  }

  private formatCurrency(amount: number, currencyCode: string = 'IRR'): string {
    return new Intl.NumberFormat(this.locale, {
      style: 'currency',
      currency: currencyCode,
    }).format(amount);
  }
}
