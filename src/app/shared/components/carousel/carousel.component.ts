import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, OnInit, computed, contentChild, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

export interface CarouselBreakpoint {
  breakpoint: string;
  numVisible: number;
  numScroll: number;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [NgTemplateOutlet, TranslateModule],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarouselComponent<T> implements OnInit, OnDestroy {
  readonly items = input<readonly T[]>([]);
  readonly visibleCount = input(1);
  readonly scrollCount = input(1);
  readonly responsiveOptions = input<readonly CarouselBreakpoint[]>([]);
  readonly label = input.required<string>();
  readonly autoplayInterval = input(0);
  readonly itemTemplate = contentChild<import('@angular/core').TemplateRef<{ $implicit: T }>>('carouselItem');

  readonly startIndex = signal(0);
  readonly effectiveVisibleCount = signal(1);
  readonly effectiveScrollCount = signal(1);
  readonly visibleItems = computed(() =>
    this.items().slice(this.startIndex(), this.startIndex() + this.effectiveVisibleCount()),
  );
  readonly canNavigate = computed(() => this.items().length > this.effectiveVisibleCount());
  readonly canGoBack = computed(() => this.startIndex() > 0);
  readonly canGoForward = computed(() =>
    this.startIndex() + this.effectiveVisibleCount() < this.items().length,
  );
  private autoplayTimer?: ReturnType<typeof setInterval>;
  private autoplayPaused = false;

  constructor() {
  }

  ngOnInit(): void {
    this.updateResponsiveCounts();
    this.startAutoplay();
  }

  @HostListener('window:resize')
  updateResponsiveCounts(): void {
    const options = [...this.responsiveOptions()]
      .filter((option) => window.innerWidth <= Number.parseInt(option.breakpoint, 10))
      .sort((a, b) => Number.parseInt(a.breakpoint, 10) - Number.parseInt(b.breakpoint, 10));
    const activeOption = options[0];

    this.effectiveVisibleCount.set(activeOption?.numVisible ?? this.visibleCount());
    this.effectiveScrollCount.set(activeOption?.numScroll ?? this.scrollCount());
    this.clampStartIndex();
  }

  previous(): void {
    this.startIndex.update((index) => Math.max(0, index - this.effectiveScrollCount()));
  }

  next(): void {
    const lastStart = Math.max(0, this.items().length - this.effectiveVisibleCount());
    this.startIndex.update((index) => Math.min(lastStart, index + this.effectiveScrollCount()));
  }

  pauseAutoplay(): void { this.autoplayPaused = true; }

  resumeAutoplay(): void { this.autoplayPaused = false; }

  private startAutoplay(): void {
    const interval = this.autoplayInterval();
    if (interval > 0) {
      this.autoplayTimer = setInterval(() => {
        if (!this.autoplayPaused && this.canGoForward()) this.next();
        else if (!this.autoplayPaused && this.startIndex() > 0) this.startIndex.set(0);
      }, interval);
    }
  }

  ngOnDestroy(): void {
    if (this.autoplayTimer) clearInterval(this.autoplayTimer);
  }

  private clampStartIndex(): void {
    const lastStart = Math.max(0, this.items().length - this.effectiveVisibleCount());
    this.startIndex.update((index) => Math.min(index, lastStart));
  }
}
