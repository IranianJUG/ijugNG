import { ChangeDetectionStrategy, Component, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';
import { JugEvent } from '../../../interfaces/event';
import { PersianDatePipe } from '../../../pipes/persian-date.pipe';
import { EventDisplayService } from '../../../services/event-display.service';
import { EventService } from '../../../services/event.service';
import { CarouselBreakpoint, CarouselComponent } from '../../../shared/components/carousel/carousel.component';

const PAYMENT_PAGE = 'https://wallet.smartispay.app/';

@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrl: './event.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CarouselComponent, PersianDatePipe, TranslateModule, RouterLink],
})
export class EventComponent implements OnInit {
  private readonly eventService = inject(EventService);
  private readonly translate = inject(TranslateService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly display = inject(EventDisplayService);

  /** Event code, from the route. */
  readonly code = input.required<string>();
  readonly event = signal<JugEvent | null>(null);
  readonly loading = signal(true);
  readonly buying = signal(false);

  readonly responsiveOptions: CarouselBreakpoint[] = [
    { breakpoint: '1023px', numVisible: 2, numScroll: 1 },
    { breakpoint: '639px', numVisible: 1, numScroll: 1 },
  ];

  ngOnInit(): void {
    this.eventService
      .getByCode(this.code())
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (event) => this.event.set(event),
        error: () => this.event.set(null), // httpInterceptor has already told the user
      });
  }

  buy(event: JugEvent): void {
    if (this.buying() || event.paymentEventId == null) return;
    this.buying.set(true);
    this.eventService
      .buyTicket(event.paymentEventId)
      .pipe(finalize(() => this.buying.set(false)))
      .subscribe({
        next: ({ success, data }) => {
          if (!success || !data) {
            alert(this.translate.instant('errors.purchaseFailed'));
          } else if (data.pay_status) {
            alert(this.translate.instant('errors.purchaseSuccess'));
          } else {
            window.location.assign(PAYMENT_PAGE + encodeURIComponent(data.payment_id));
          }
        },
        error: () => undefined, // httpInterceptor has already told the user
      });
  }
}
