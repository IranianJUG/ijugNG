import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CarouselBreakpoint, CarouselComponent } from '../../shared/components/carousel/carousel.component';
import { TOOL_CATEGORIES, ToolCategory } from './tools.data';

@Component({
  selector: 'app-tools',
  imports: [CarouselComponent, TranslateModule],
  templateUrl: './tools.component.html',
  styleUrl: './tools.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToolsComponent {
  private readonly translate = inject(TranslateService);

  readonly categories = TOOL_CATEGORIES;
  readonly responsiveOptions: CarouselBreakpoint[] = [
    { breakpoint: '1024px', numVisible: 2, numScroll: 2 },
    { breakpoint: '640px', numVisible: 1, numScroll: 1 },
  ];

  readonly lang = toSignal(this.translate.onLangChange.pipe(map((event) => event.lang)), {
    initialValue: this.translate.currentLang ?? 'fa',
  });

  readonly activeKey = signal<ToolCategory['key']>('ide');
  readonly active = computed(() => this.categories.find((c) => c.key === this.activeKey())!);
}
