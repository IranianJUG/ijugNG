import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { JugEvent } from '../../../interfaces/event';
import { PersianDatePipe } from '../../../pipes/persian-date.pipe';
import { EventDisplayService } from '../../../services/event-display.service';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, PersianDatePipe, TranslateModule],
  templateUrl: './event-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCardComponent {
  readonly event = input.required<JugEvent>();
  protected readonly display = inject(EventDisplayService);
}
