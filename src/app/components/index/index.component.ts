
import {Component, ChangeDetectionStrategy, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {RouterLink} from '@angular/router';
import {catchError, map, of} from 'rxjs';
import {animate, style, transition, trigger} from "@angular/animations";
import {TranslateModule} from "@ngx-translate/core";
import {Index} from "../../interfaces";
import {JugEvent} from "../../interfaces/event";
import {EventService} from "../../services/event.service";
import {EventCardComponent} from "../events/event-card/event-card.component";
import { environment } from '../../../environments/environment';
import {ParallaxDirective} from "../../shared/directives/parallax.directive";
import {CarouselComponent, CarouselBreakpoint} from "../../shared/components/carousel/carousel.component";

const imagePrefix = environment.IMAGE_URL;
const sliderPrefix = environment.PUBLIC_URL;
const RECENT_EVENTS = 3;

@Component({
    selector: 'app-index',
    imports: [
        CarouselComponent,
        EventCardComponent,
        ParallaxDirective,
        RouterLink,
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
  private readonly eventService = inject(EventService);

  /** Latest events by start date; undefined while loading, null if they could not be loaded. */
  readonly recentEvents = toSignal<JugEvent[] | null>(
    this.eventService.getPage(0, RECENT_EVENTS).pipe(
      map((response) => response.items),
      catchError(() => of(null)),
    ),
  );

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
