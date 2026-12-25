import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgTemplateOutlet } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { finalize, Observable, of, switchMap } from 'rxjs';
import { ApiProblem, EventType, NewEvent } from '../../../interfaces/event';
import { PersianDatePipe } from '../../../pipes/persian-date.pipe';
import { EventService } from '../../../services/event.service';
import { IMAGE_TYPES, ImageResizeService, toBase64 } from '../../../services/image-resize.service';

const CODE = /^[a-z0-9]+([_-][a-z0-9]+)*$/i;
const WHOLE_NUMBER = /^\d+$/;
const MAX_THUMBNAIL_BYTES = 5 * 1024 * 1024;

function notBlank(control: AbstractControl<string>): ValidationErrors | null {
  return control.value.trim() ? null : { required: true };
}

function thumbnailFile({ value }: AbstractControl<File | null>): ValidationErrors | null {
  return !value || (IMAGE_TYPES.includes(value.type) && value.size <= MAX_THUMBNAIL_BYTES) ? null : { file: true };
}

/** Form that adds an event through the event API. The API makes the final check of every field. */
@Component({
  selector: 'app-add-event',
  imports: [NgTemplateOutlet, ReactiveFormsModule, RouterLink, TranslateModule, PersianDatePipe],
  templateUrl: './add-event.component.html',
  styleUrl: './add-event.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddEventComponent {
  private readonly eventService = inject(EventService);
  private readonly imageResize = inject(ImageResizeService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly types = signal<EventType[]>([]);
  readonly typesFailed = signal(false);
  readonly addingType = signal(false);
  readonly savingType = signal(false);
  readonly typeFailed = signal(false);

  readonly saving = signal(false);
  /** Translation key of the message above the save button. */
  readonly error = signal<string | null>(null);

  readonly form = this.fb.group({
    subject: this.fb.nonNullable.control('', [notBlank, Validators.maxLength(255)]),
    code: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(64), Validators.pattern(CODE)]),
    eventTypeId: this.fb.control<number | null>(null, Validators.required),
    startDate: this.fb.nonNullable.control('', Validators.required),
    endDate: this.fb.nonNullable.control('', [Validators.required, (end) => this.notBeforeStart(end)]),
    address: this.fb.nonNullable.control('', Validators.maxLength(500)),
    linkGoogleMap: this.fb.nonNullable.control('', [Validators.maxLength(2048), Validators.pattern(/^https:\/\/\S+$/)]),
    price: this.fb.control<number | null>(null, Validators.pattern(WHOLE_NUMBER)),
    capacity: this.fb.control<number | null>(null, Validators.pattern(WHOLE_NUMBER)),
    paymentEventId: this.fb.control<number | null>(null, [Validators.pattern(WHOLE_NUMBER), Validators.min(1)]),
    description: this.fb.nonNullable.control('', Validators.maxLength(10_000)),
    thumbnail: this.fb.control<File | null>(null, thumbnailFile),
  });

  readonly imageTypes = IMAGE_TYPES.join(',');
  /** Local address of the chosen thumbnail. */
  readonly preview = signal<string | null>(null);

  readonly typeName = this.fb.nonNullable.control('', [notBlank, Validators.maxLength(100)]);
  readonly typeCode = this.fb.nonNullable.control('', [
    Validators.required,
    Validators.maxLength(64),
    Validators.pattern(CODE),
  ]);

  constructor() {
    this.form.controls.startDate.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.form.controls.endDate.updateValueAndValidity());
    this.form.controls.thumbnail.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.updatePreview());
    this.destroyRef.onDestroy(() => this.clearPreview());
    this.loadTypes();
  }

  chooseThumbnail(input: HTMLInputElement): void {
    const file = input.files?.[0];
    input.value = ''; // so that choosing the same file again is noticed
    if (!file) return;
    this.form.controls.thumbnail.setValue(file);
    this.form.controls.thumbnail.markAsTouched();
  }

  loadTypes(): void {
    this.typesFailed.set(false);
    this.eventService
      .getTypes()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({ items }) => {
          this.types.set(items);
          this.addingType.set(!items.length);
          if (items.length === 1) this.form.controls.eventTypeId.setValue(items[0].id);
        },
        error: () => this.typesFailed.set(true),
      });
  }

  addType(): void {
    if (this.savingType()) return;
    this.typeFailed.set(this.typeName.invalid || this.typeCode.invalid);
    if (this.typeFailed()) return;

    this.savingType.set(true);
    this.eventService
      .createType({ name: this.typeName.value, code: this.typeCode.value })
      .pipe(finalize(() => this.savingType.set(false)))
      .subscribe({
        next: (type) => {
          this.types.update((types) => [...types, type]);
          this.form.controls.eventTypeId.setValue(type.id);
          this.addingType.set(false);
          this.typeName.reset();
          this.typeCode.reset();
        },
        error: () => this.typeFailed.set(true),
      });
  }

  /** Translation key of the field's error, or null when there is nothing to show. */
  fieldError(name: string): string | null {
    const control = this.form.get(name);
    if (!control?.touched || control.valid) return null;
    return `admin.invalid.${control.hasError('taken') ? 'codeTaken' : name}`;
  }

  save(): void {
    if (this.saving()) return;
    this.error.set(null);
    if (this.form.invalid) {
      this.showFieldErrors();
      return;
    }

    this.saving.set(true);
    this.thumbnailText()
      .pipe(
        switchMap((thumbnail) => this.eventService.create(this.toEvent(thumbnail))),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        // The table shows the event; its thumbnail is not needed there
        next: (event) => void this.router.navigate(['/admin/events'], { state: { created: { ...event, thumbnail: null } } }),
        error: (error: HttpErrorResponse) => this.showApiError(error),
      });
  }

  private thumbnailText(): Observable<string | null> {
    const file = this.form.controls.thumbnail.value;
    return file ? this.imageResize.shrink(file).pipe(switchMap(toBase64)) : of(null);
  }

  private updatePreview(): void {
    this.clearPreview();
    const { value, valid } = this.form.controls.thumbnail;
    if (value && valid) this.preview.set(URL.createObjectURL(value));
  }

  private clearPreview(): void {
    const url = this.preview();
    if (url) URL.revokeObjectURL(url);
    this.preview.set(null);
  }

  private toEvent(thumbnail: string | null): NewEvent {
    const value = this.form.getRawValue();
    return {
      subject: value.subject.trim(),
      code: value.code,
      eventTypeId: value.eventTypeId!,
      startDate: new Date(value.startDate).toISOString(),
      endDate: new Date(value.endDate).toISOString(),
      address: value.address.trim() || null,
      linkGoogleMap: value.linkGoogleMap || null,
      price: value.price,
      capacity: value.capacity,
      remainingCapacity: value.capacity, // no seat of a new event is taken yet
      paymentEventId: value.paymentEventId,
      payable: !!value.price,
      description: value.description.trim() || null,
      thumbnail,
    };
  }

  private showApiError(error: HttpErrorResponse): void {
    if (error.status === 409) {
      this.form.controls.code.setErrors({ taken: true });
    } else if (error.status === 413) {
      this.form.controls.thumbnail.setErrors({ rejected: true });
    } else {
      const problem = error.error as ApiProblem | null;
      for (const { field } of problem?.errors ?? []) {
        this.form.get(field)?.setErrors({ rejected: true });
      }
    }
    if (this.form.invalid) this.showFieldErrors();
    else this.error.set('errors.requestFailed');
  }

  private showFieldErrors(): void {
    this.form.markAllAsTouched();
    this.error.set('admin.fixErrors');
    this.host.nativeElement.querySelector<HTMLElement>('[formControlName].ng-invalid')?.focus();
  }

  private notBeforeStart(end: AbstractControl<string>): ValidationErrors | null {
    const start = this.form?.controls.startDate.value; // the form does not exist yet on the first check
    return start && end.value && new Date(end.value) < new Date(start) ? { beforeStart: true } : null;
  }
}
