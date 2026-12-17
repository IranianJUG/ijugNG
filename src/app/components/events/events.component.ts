import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { EventService } from '../../services/event.service';
import { EventInterface } from '../../interfaces/event';
import { environment } from '../../../environments/environment';
import { RouterLink } from '@angular/router';
import { PersianDatePipe } from '../../pipes/persian-date.pipe';
import { TranslateModule } from '@ngx-translate/core';

const imagePrefix = environment.IMAGE_URL;

@Component({
    selector: 'app-events',
    imports: [RouterLink, PersianDatePipe, TranslateModule],
    templateUrl: './events.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './events.component.scss'
})
export class EventsComponent {
  private readonly eventService = inject(EventService);
  events = toSignal(
    this.eventService.getAll().pipe(map((response) => response.data)),
    { initialValue: [] as EventInterface[] },
  );
  protected readonly imagePrefix = imagePrefix;
}
