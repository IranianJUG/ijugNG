import { discardPeriodicTasks, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { SponsorsComponent } from './sponsors.component';
import { SPONSORS } from './sponsors.data';

describe('SponsorsComponent', () => {
  function create(reducedMotion: boolean) {
    spyOn(window, 'matchMedia').and.returnValue({ matches: reducedMotion } as MediaQueryList);
    TestBed.configureTestingModule({ imports: [SponsorsComponent, TranslateModule.forRoot()] });
    const fixture = TestBed.createComponent(SponsorsComponent);
    fixture.detectChanges();
    return () => {
      fixture.detectChanges();
      return fixture.nativeElement.querySelector('img').alt as string;
    };
  }

  it('moves on by itself and starts again after the last sponsor', fakeAsync(() => {
    const first = create(false);
    expect(first()).toBe(SPONSORS[0].name);
    tick(3000);
    expect(first()).toBe(SPONSORS[1].name);

    const seen = new Set<string>();
    for (let i = 0; i < SPONSORS.length; i++) {
      tick(3000);
      seen.add(first());
    }
    expect(seen).toContain(SPONSORS[0].name);
    discardPeriodicTasks();
  }));

  it('stays still when the visitor prefers reduced motion', fakeAsync(() => {
    const first = create(true);
    tick(30_000);
    expect(first()).toBe(SPONSORS[0].name);
  }));
});
