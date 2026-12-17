
import {Component, signal, computed, inject, ChangeDetectionStrategy} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';



@Component({
    selector: 'app-contact-us',
    imports: [ReactiveFormsModule, TranslateModule],
    templateUrl: './contact-us.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './contact-us.component.scss'
})

export class ContactUsComponent {


  fb = inject(FormBuilder);

  loading = signal(false);
  success = signal(false);
  error = signal(false);


  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  private readonly formStatus = toSignal(this.contactForm.statusChanges, {
    initialValue: this.contactForm.status,
  });

  disableSubmit = computed(() =>
    this.loading() || this.formStatus() !== 'VALID'
  );

  onSubmit() {
    if (this.contactForm.invalid) return;

    this.loading.set(true);
    this.success.set(false);
    this.error.set(false);

    const data = this.contactForm.value;
    console.log('Sending email...', data);

    // Simulate async email send
    setTimeout(() => {
      this.loading.set(false);
      this.success.set(true);
      this.contactForm.reset();
    }, 1500);
  }
}
