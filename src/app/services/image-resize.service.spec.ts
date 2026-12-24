import { firstValueFrom } from 'rxjs';
import { ImageResizeService } from './image-resize.service';

describe('ImageResizeService', () => {
  const service = new ImageResizeService();

  async function png(width: number, height: number): Promise<File> {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d')!.fillRect(0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve));
    return new File([blob!], 'a.png', { type: 'image/png' });
  }

  async function sizeAfter(width: number, height: number) {
    const image = await createImageBitmap(await firstValueFrom(service.shrink(await png(width, height))));
    return [image.width, image.height];
  }

  it('shrinks large images and keeps their shape', async () => {
    expect(await sizeAfter(2400, 1200)).toEqual([1200, 600]);
    expect(await sizeAfter(1000, 4000)).toEqual([300, 1200]);
  });

  it('does not enlarge small images', async () => {
    expect(await sizeAfter(200, 100)).toEqual([200, 100]);
  });

  it('returns files that are not images unchanged', async () => {
    const file = new File(['text'], 'a.png', { type: 'image/png' });
    expect(await firstValueFrom(service.shrink(file))).toBe(file);
  });
});
