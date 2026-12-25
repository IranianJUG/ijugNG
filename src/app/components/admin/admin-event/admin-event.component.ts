import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { JugEvent } from '../../../interfaces/event';
import { PersianDatePipe } from '../../../pipes/persian-date.pipe';
import { EventService } from '../../../services/event.service';
import { GalleryUploadComponent } from '../gallery-upload/gallery-upload.component';

const PAGE_SIZE = 20;

/** Table of all events, latest start date first, where admins add events and gallery images. */
@Component({
  selector: 'app-admin-event',
  imports: [RouterLink, TranslateModule, PersianDatePipe, GalleryUploadComponent],
  templateUrl: './admin-event.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminEventComponent {
  private readonly eventService = inject(EventService);
  private readonly destroyRef = inject(DestroyRef);
  private nextPage = 0;

  /** The event that was just added, when coming from the add-event page. */
  readonly created: JugEvent | null = inject(Router).currentNavigation()?.extras.state?.['created'] ?? null;

  // The new event is shown even when its date puts it on a later page
  private readonly loaded = signal<JugEvent[]>(this.created ? [this.created] : []);
  readonly events = computed(() =>
    [...this.loaded()].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()),
  );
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
        next: ({ items, totalPages }) => {
          const shown = new Set(this.loaded().map((event) => event.id));
          this.loaded.update((events) => [...events, ...items.filter((event) => !shown.has(event.id))]);
          this.nextPage++;
          this.hasMore.set(this.nextPage < totalPages);
          this.loading.set(false);
        },
        error: () => {
          this.failed.set(true);
          this.loading.set(false);
        },
      });
  }
}
