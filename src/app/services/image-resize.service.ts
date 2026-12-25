import { Injectable } from '@angular/core';
import { defer, Observable } from 'rxjs';

/** The image types the event API accepts. */
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const MAX_SIZE = 1200;
const QUALITY = 0.85;

/** The content of a file as Base64 text, as the event API expects a thumbnail. */
export function toBase64(file: Blob): Observable<string> {
  return new Observable((subscriber) => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string; // data:<type>;base64,<content>
      subscriber.next(url.slice(url.indexOf(',') + 1));
      subscriber.complete();
    };
    reader.onerror = () => subscriber.error(reader.error);
    reader.readAsDataURL(file);
  });
}

@Injectable({ providedIn: 'root' })
export class ImageResizeService {
  /**
   * A copy of at most 1200 pixels wide and high, without hidden data such as the place a photo was taken.
   * Files the browser cannot read are returned as they are, for the API to judge.
   */
  shrink(file: File): Observable<Blob> {
    return defer(async () => {
      let image: ImageBitmap;
      try {
        image = await createImageBitmap(file);
      } catch {
        return file;
      }
      const scale = Math.min(1, MAX_SIZE / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height);
      image.close();
      // Browsers that cannot write WebP use PNG instead
      return new Promise<Blob>((resolve) => canvas.toBlob((blob) => resolve(blob ?? file), 'image/webp', QUALITY));
    });
  }
}
