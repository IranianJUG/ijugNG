import {Component, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {FaIconComponent} from "@fortawesome/angular-fontawesome";
import {PersianDatePipe} from "../../../pipes/persian-date.pipe";
import {TranslateModule} from "@ngx-translate/core";
import {PaymentService} from "../../../services/payment.service";
import {PaymentsResponse} from "../../../interfaces/payment";
import {NgClass} from "@angular/common";
import { finalize } from 'rxjs';

@Component({
    selector: 'app-payments',
    imports: [
        PersianDatePipe,
        TranslateModule,
        NgClass
    ],
    templateUrl: './payments.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './payments.component.scss'
})
export class PaymentsComponent implements OnInit{
  payments!:PaymentsResponse
  loading = true;
  constructor(private paymentService:PaymentService) {
  }
  ngOnInit() {
    this.paymentService.getPayments().pipe(finalize(() => this.loading = false)).subscribe(payments => {
      this.payments = payments;
    })
  }

  getSeverity(status: number) {
    switch (status) {
      case 1:
        return 'badge-success';
      default:
        return 'badge-info';
    }
  }
}
