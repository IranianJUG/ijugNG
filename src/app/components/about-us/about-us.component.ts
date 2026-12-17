import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { EE4J } from './ee4j.data';

@Component({
    selector: 'app-about-us',
    imports: [TranslateModule],
    templateUrl: './about-us.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './about-us.component.scss'
})
export class AboutUsComponent {
  private readonly translate = inject(TranslateService);

  readonly ee4j = EE4J;
  readonly lang = toSignal(this.translate.onLangChange.pipe(map((event) => event.lang)), {
    initialValue: this.translate.currentLang ?? 'fa',
  });
  readonly ee4jText = computed(() => (this.lang() === 'en' ? this.ee4j.en : this.ee4j.fa));
}
