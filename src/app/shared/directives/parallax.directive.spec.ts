import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ParallaxDirective } from './parallax.directive';

@Component({ imports: [ParallaxDirective], template: '<div appParallax></div>' })
class HostComponent {}

describe('ParallaxDirective', () => {
  function render(matches: boolean) {
    spyOn(window, 'matchMedia').and.returnValue({ matches } as MediaQueryList);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return { fixture, style: (fixture.nativeElement.firstChild as HTMLElement).style };
  }

  async function move(x: number, y: number) {
    dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y }));
    await new Promise((resolve) => setTimeout(resolve, 50));
  }

  beforeEach(() => {
    spyOn(window, 'requestAnimationFrame').and.callFake((callback) => window.setTimeout(callback, 0));
  });

  it('follows the pointer until it is destroyed', async () => {
    const { fixture, style } = render(true);
    await move(innerWidth, 0);
    expect(Number(style.getPropertyValue('--px'))).toBe(1);
    expect(Number(style.getPropertyValue('--py'))).toBe(-1);

    fixture.destroy();
    await move(0, 0);
    expect(Number(style.getPropertyValue('--px'))).toBe(1);
  });

  it('stays still on touch screens and when less motion is preferred', async () => {
    const { style } = render(false);
    await move(innerWidth, 0);
    expect(style.getPropertyValue('--px')).toBe('');
  });
});
