import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CarouselComponent } from '../../shared/components/carousel/carousel.component';
import { FRAMEWORKS, Framework, FrameworkText, VERSIONS_CHECKED_ON } from './frameworks.data';

@Component({
  selector: 'app-frameworks',
  imports: [CarouselComponent, TranslateModule],
  templateUrl: './frameworks.component.html',
  styleUrl: './frameworks.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FrameworksComponent {
  private readonly translate = inject(TranslateService);

  readonly frameworks = FRAMEWORKS;
  readonly checkedOn = VERSIONS_CHECKED_ON;
  readonly lang = toSignal(this.translate.onLangChange.pipe(map((event) => event.lang)), {
    initialValue: this.translate.currentLang ?? 'fa',
  });

  text(framework: Framework): FrameworkText {
    return this.lang() === 'en' ? framework.en : framework.fa;
  }
}
