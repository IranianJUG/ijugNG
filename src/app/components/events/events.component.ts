import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { JugEvent } from '../../interfaces/event';
import { EventService } from '../../services/event.service';
import { EventCardComponent } from './event-card/event-card.component';

const PAGE_SIZE = 12;

@Component({
  selector: 'app-events',
  imports: [RouterLink, EventCardComponent, TranslateModule],
  templateUrl: './events.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './events.component.scss',
})
export class EventsComponent {
  private readonly eventService = inject(EventService);
  private readonly destroyRef = inject(DestroyRef);
  private nextPage = 0;

  readonly events = signal<JugEvent[]>([]);
  readonly loading = signal(false);
  readonly failed = signal(false);
  readonly hasMore = signal(false);

  constructor() {
    this.loadMore();
  }

  loadMore(): void {
    if (this.loading()) return;
    this.loading.set(true);
    this.failed.set(false);
    this.eventService
      .getPage(this.nextPage, PAGE_SIZE)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          // An event added since the last page shifts the rest along, so skip any already shown
          const shown = new Set(this.events().map((event) => event.id));
          this.events.update((events) => [...events, ...response.items.filter((event) => !shown.has(event.id))]);
          this.nextPage++;
          this.hasMore.set(this.nextPage < response.totalPages);
          this.loading.set(false);
        },
        error: () => {
          this.failed.set(true);
          this.loading.set(false);
        },
      });
  }
}
