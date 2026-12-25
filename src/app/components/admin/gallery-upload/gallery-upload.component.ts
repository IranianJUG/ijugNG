import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';
import { catchError, concatMap, EMPTY, finalize, from, switchMap, tap } from 'rxjs';
import { JugEvent } from '../../../interfaces/event';
import { EventDisplayService } from '../../../services/event-display.service';
import { EventService } from '../../../services/event.service';
import { IMAGE_TYPES, ImageResizeService } from '../../../services/image-resize.service';

const MAX_IMAGES = 20;
const MAX_BYTES = 20 * 1024 * 1024;

/** An image that was not added; the reason is a translation key under admin.upload. */
interface Problem {
  file: File;
  reason: 'type' | 'size' | 'unreadable' | 'failed';
}

/** The name with the extension of the image's type, which shrinking can change. */
const nameFor = (file: File, image: Blob) =>
  image.type === file.type ? file.name : `${file.name.replace(/\.[^.]*$/, '')}.${image.type.split('/')[1]}`;

/** Button that adds images to the gallery of an event, once the event has ended. */
@Component({
  selector: 'app-gallery-upload',
  imports: [TranslateModule],
  templateUrl: './gallery-upload.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryUploadComponent {
  private readonly eventService = inject(EventService);
  private readonly imageResize = inject(ImageResizeService);
  protected readonly display = inject(EventDisplayService);

  readonly event = input.required<JugEvent>();
  readonly imageTypes = IMAGE_TYPES.join(',');

  /** Which image is being sent, and how much of all of them is sent; null when idle. */
  readonly progress = signal<{ number: number; total: number; percent: number } | null>(null);
  readonly added = signal(0);
  readonly tooMany = signal(false);
  readonly problems = signal<Problem[]>([]);
  readonly failedFiles = computed(() =>
    this.problems().filter(({ reason }) => reason === 'failed').map(({ file }) => file),
  );

  choose(input: HTMLInputElement): void {
    const files = [...(input.files ?? [])];
    input.value = ''; // so that choosing the same files again is noticed
    if (files.length) this.upload(files);
  }

  /** Sends the valid images one by one and lists the others. */
  upload(files: File[]): void {
    if (this.progress() || !this.display.hasEnded(this.event())) return;
    this.added.set(0);
    this.problems.set([]);
    this.tooMany.set(files.length > MAX_IMAGES);
    if (this.tooMany()) return;

    const valid = files.filter((file) => {
      if (!IMAGE_TYPES.includes(file.type)) this.addProblem(file, 'type');
      else if (file.size > MAX_BYTES) this.addProblem(file, 'size');
      else return true;
      return false;
    });
    const total = valid.length;
    if (!total) return;

    this.progress.set({ number: 1, total, percent: 0 });
    from(valid)
      .pipe(
        concatMap((file, index) => {
          const showSent = (part: number) =>
            this.progress.set({ number: index + 1, total, percent: Math.round(((index + part) / total) * 100) });
          showSent(0);
          return this.imageResize.shrink(file).pipe(
            switchMap((image) => {
              if (image === file) {
                // The browser could not read it, and the API would store it without checking
                this.addProblem(file, 'unreadable');
                return EMPTY;
              }
              return this.eventService.addToGallery(this.event(), image, nameFor(file, image));
            }),
            catchError(() => {
              this.addProblem(file, 'failed');
              return EMPTY;
            }),
            tap((step) => {
              if (step.type === HttpEventType.UploadProgress && step.total) showSent(step.loaded / step.total);
              if (step.type === HttpEventType.Response) this.added.update((count) => count + 1);
            }),
          );
        }),
        finalize(() => this.progress.set(null)),
      )
      .subscribe();
  }

  private addProblem(file: File, reason: Problem['reason']): void {
    this.problems.update((problems) => [...problems, { file, reason }]);
  }
}
