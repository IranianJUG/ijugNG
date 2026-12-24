import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CarouselBreakpoint, CarouselComponent } from '../../../shared/components/carousel/carousel.component';
import { SPONSORS } from './sponsors.data';

const SLIDE_INTERVAL_MS = 3000;

/** Sponsor slideshow shown above the footer on every page. */
@Component({
  selector: 'app-sponsors',
  imports: [CarouselComponent, TranslateModule],
  templateUrl: './sponsors.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SponsorsComponent {
  readonly sponsors = SPONSORS;
  /** Visitors who ask their system for less motion move the slides themselves. */
  readonly interval = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : SLIDE_INTERVAL_MS;
  readonly responsiveOptions: CarouselBreakpoint[] = [
    { breakpoint: '1023px', numVisible: 4, numScroll: 1 },
    { breakpoint: '767px', numVisible: 3, numScroll: 1 },
    { breakpoint: '479px', numVisible: 2, numScroll: 1 },
  ];
}
