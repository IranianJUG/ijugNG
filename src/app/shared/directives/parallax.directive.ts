import { DestroyRef, Directive, ElementRef, inject, NgZone } from '@angular/core';

/**
 * Sets `--px` and `--py` on its element to the pointer position in the window, from -1 to 1.
 * Does nothing on touch screens or when the visitor prefers less motion.
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  constructor() {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    const style = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.style;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        style.setProperty('--px', ((event.clientX / innerWidth) * 2 - 1).toFixed(3));
        style.setProperty('--py', ((event.clientY / innerHeight) * 2 - 1).toFixed(3));
      });
    };
    // Outside Angular, so that moving the pointer does not run change detection
    inject(NgZone).runOutsideAngular(() => addEventListener('pointermove', move, { passive: true }));
    inject(DestroyRef).onDestroy(() => {
      removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    });
  }
}
