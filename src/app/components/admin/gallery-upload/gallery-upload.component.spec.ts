import { TestBed } from '@angular/core/testing';
import { HttpEventType, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TranslateModule } from '@ngx-translate/core';
import { of } from 'rxjs';
import { JugEvent } from '../../../interfaces/event';
import { ImageResizeService } from '../../../services/image-resize.service';
import { GalleryUploadComponent } from './gallery-upload.component';

const HOUR = 3_600_000;
const at = (offset: number) => new Date(Date.now() + offset).toISOString();
const image = (name: string, type = 'image/png', size = 10) => new File([new Uint8Array(size)], name, { type });

describe('GalleryUploadComponent', () => {
  let http: HttpTestingController;

  function open(startDate = at(-2 * HOUR), endDate = at(-HOUR)) {
    TestBed.configureTestingModule({
      imports: [GalleryUploadComponent, TranslateModule.forRoot()],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ImageResizeService,
          // Like the real one, returns the file itself when it is not readable
          useValue: { shrink: (file: File) => of(file.name === 'broken.png' ? file : new Blob(['x'], { type: 'image/webp' })) },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(GalleryUploadComponent);
    fixture.componentRef.setInput('event', { id: 3, code: 'JUG-3', subject: 'Java', startDate, endDate } as JugEvent);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const choose = (...chosen: File[]) => {
      const input = page.querySelector('input')!;
      const files = new DataTransfer();
      chosen.forEach((file) => files.items.add(file));
      input.files = files.files;
      input.dispatchEvent(new Event('change'));
      fixture.detectChanges();
    };
    return { fixture, page, choose, button: page.querySelector('button')! };
  }

  const request = () => http.expectOne((r) => r.method === 'POST' && r.url.endsWith('/api/gallery'));

  it('is only possible after the event has ended', () => {
    for (const start of [HOUR, -HOUR]) {
      const { page, button, choose } = open(at(start), at(2 * HOUR));
      expect(button.disabled).toBeTrue();
      expect(page.textContent).toContain('admin.availableAfterEnd');
      choose(image('a.png'));
      http.verify();
      TestBed.resetTestingModule();
    }

    const { page, button } = open();
    expect(button.disabled).toBeFalse();
    expect(page.textContent).not.toContain('admin.availableAfterEnd');
  });

  it('adds the images to the event one by one and shows the progress', () => {
    const { fixture, page, choose, button } = open();
    choose(image('a.png'), image('b.webp', 'image/webp'));

    const first = request();
    expect(first.request.params.get('eventID')).toBe('3');
    expect(first.request.params.get('eventCode')).toBe('JUG-3');
    expect(first.request.params.get('fileName')).toBe('a.webp');
    expect(button.disabled).toBeTrue();
    first.event({ type: HttpEventType.UploadProgress, loaded: 5, total: 10 });
    fixture.detectChanges();
    expect(page.querySelector('progress')!.value).toBe(25);

    first.flush({});
    request().flush({});
    fixture.detectChanges();
    expect(page.querySelector('progress')).toBeNull();
    expect(page.querySelector('[role=status]')?.textContent).toContain('admin.upload.added');
    expect(fixture.componentInstance.added()).toBe(2);
    expect(page.querySelector('[role=alert]')).toBeNull();
    expect(button.disabled).toBeFalse();
  });

  it('names the images it cannot accept, and adds the others', () => {
    const { fixture, page, choose } = open();
    choose(
      image('a.svg', 'image/svg+xml'),
      image('large.png', 'image/png', 20 * 1024 * 1024 + 1),
      image('broken.png'),
      image('good.png'),
    );
    request().flush({});
    fixture.detectChanges();

    const problems = [...page.querySelectorAll('[role=alert] li')].map((item) => item.textContent?.trim());
    expect(problems).toEqual([
      'a.svg: admin.upload.type', 'large.png: admin.upload.size', 'broken.png: admin.upload.unreadable',
    ]);
    expect(page.querySelector('[role=alert] button')).toBeNull();
    expect(fixture.componentInstance.added()).toBe(1);
  });

  it('rejects more than 20 images at once', () => {
    const { page, choose } = open();
    choose(...Array.from({ length: 21 }, (_, i) => image(`${i}.png`)));
    expect(page.querySelector('[role=alert]')?.textContent).toContain('admin.upload.tooMany');
    http.verify();
  });

  it('goes on after a failed upload, which can be tried again', () => {
    const { fixture, page, choose } = open();
    choose(image('a.png'), image('b.png'));
    request().flush(null, { status: 500, statusText: 'error' });
    request().flush({});
    fixture.detectChanges();
    expect(page.querySelector('[role=alert]')?.textContent).toContain('a.png: admin.upload.failed');

    page.querySelector<HTMLButtonElement>('[role=alert] button')!.click();
    const retried = request();
    expect(retried.request.params.get('fileName')).toBe('a.webp');
    retried.flush({});
    fixture.detectChanges();
    expect(page.querySelector('[role=alert]')).toBeNull();
    http.verify();
  });
});
