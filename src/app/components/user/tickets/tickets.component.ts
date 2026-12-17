import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {TranslateModule} from "@ngx-translate/core";
import {TicketService} from "../../../services/ticket.service";
import {TicketResponse, TicketsResponse} from "../../../interfaces/ticket";
import {PersianDatePipe} from "../../../pipes/persian-date.pipe";
import {faCircleInfo} from '@fortawesome/free-solid-svg-icons';
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {RouterLink} from "@angular/router";
import { finalize } from 'rxjs';


@Component({
    selector: 'app-tickets',
    imports: [
        TranslateModule,
        PersianDatePipe,
        FaIconComponent,
        RouterLink
    ],
    templateUrl: './tickets.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './tickets.component.scss'
})
export class TicketsComponent implements OnInit{
  tickets!:TicketsResponse
  loading = true;
  constructor(private ticketService:TicketService) {
  }
  ngOnInit() {
    this.ticketService.getTickets().pipe(finalize(() => this.loading = false)).subscribe(tickets => {
      this.tickets = tickets;
    })
  }
  protected readonly faCircleInfo = faCircleInfo;
}
