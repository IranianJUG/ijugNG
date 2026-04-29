
import {Component, signal, computed, inject} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-us.component.html',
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

  disableSubmit = computed(() =>
    this.loading() || this.contactForm.invalid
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
