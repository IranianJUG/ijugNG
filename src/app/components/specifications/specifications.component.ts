import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CarouselBreakpoint, CarouselComponent } from '../../shared/components/carousel/carousel.component';
import { SPEC_FAMILIES, SpecFamily, SpecGroup } from './specifications.data';

type GroupFilter = SpecGroup | 'all';

@Component({
  selector: 'app-specifications',
  imports: [CarouselComponent, TranslateModule],
  templateUrl: './specifications.component.html',
  styleUrl: './specifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpecificationsComponent {
  private readonly translate = inject(TranslateService);

  readonly families = SPEC_FAMILIES;
  readonly responsiveOptions: CarouselBreakpoint[] = [
    { breakpoint: '1024px', numVisible: 2, numScroll: 2 },
    { breakpoint: '640px', numVisible: 1, numScroll: 1 },
  ];

  readonly lang = toSignal(this.translate.onLangChange.pipe(map((event) => event.lang)), {
    initialValue: this.translate.currentLang ?? 'fa',
  });

  readonly activeKey = signal<SpecFamily['key']>('jakartaee');
  readonly groupFilter = signal<GroupFilter>('all');

  readonly active = computed(() => this.families.find((f) => f.key === this.activeKey())!);
  readonly text = computed(() => (this.lang() === 'en' ? this.active().en : this.active().fa));
  readonly visibleSpecs = computed(() => {
    const filter = this.groupFilter();
    const specs = this.active().specs;
    return filter === 'all' ? specs : specs.filter((spec) => spec.group === filter);
  });
  // Changes whenever the slide list changes, so the carousel restarts at the first slide
  readonly sliderKey = computed(() => `${this.activeKey()}-${this.groupFilter()}`);

  selectFamily(key: SpecFamily['key']): void {
    this.activeKey.set(key);
    this.groupFilter.set('all');
  }

  countIn(group: GroupFilter): number {
    const specs = this.active().specs;
    return group === 'all' ? specs.length : specs.filter((spec) => spec.group === group).length;
  }
}
