import { Injectable } from '@angular/core';
import { defer, Observable } from 'rxjs';

const MAX_SIZE = 1200;
const QUALITY = 0.85;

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
