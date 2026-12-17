
import {Component, ChangeDetectionStrategy, signal} from '@angular/core';
import {animate, style, transition, trigger} from "@angular/animations";
import {TranslateModule} from "@ngx-translate/core";
import {Index} from "../../interfaces";
import { environment } from '../../../environments/environment';
import {CarouselComponent, CarouselBreakpoint} from "../../shared/components/carousel/carousel.component";

const imagePrefix = environment.IMAGE_URL;
const sliderPrefix = environment.PUBLIC_URL;

@Component({
    selector: 'app-index',
    imports: [
        CarouselComponent,
        TranslateModule,
    ],
    templateUrl: './index.component.html',
    styleUrl: './index.component.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    animations: [
        trigger('slideInLeft', [
            transition(':enter', [
                style({ transform: 'translateX(-100%)' }),
                animate('200ms ease-in', style({ transform: 'translateX(0)' })),
            ]),
            transition(':leave', [
                animate('200ms ease-out', style({ transform: 'translateX(-100%)' })),
            ]),
        ]),
    ]
})

export class IndexComponent {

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

      numScroll: 1
    }
  ]
  indexData = signal<Index>({
    sliders: [],
    recentEvents: [],
    topics: [],
    instructors: [],
    sponsors: [],
    ticketCount: false,
    eventsCount: false,
    usersCount: false,
  });

  protected readonly imagePrefix = imagePrefix;
  protected readonly sliderPrefix = sliderPrefix;
}
