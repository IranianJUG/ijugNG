import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CarouselComponent } from '../../shared/components/carousel/carousel.component';
import { environment } from '../../../environments/environment';
import { FALLBACK_VERSIONS_UPDATED_ON, FRAMEWORKS, Framework, FrameworkText } from './frameworks.data';

/** Shape of environment.VERSIONS_URL; see docs/framework-versions.md. */
interface VersionsResponse {
  updatedOn?: string;
  versions?: Record<string, string>;
}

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
  /** Latest version per framework key; starts with the built-in fallback values. */
  readonly versions = signal<Record<string, string | undefined>>(
    Object.fromEntries(FRAMEWORKS.map((f) => [f.key, f.version])),
  );
  readonly updatedOn = signal(FALLBACK_VERSIONS_UPDATED_ON);
  readonly lang = toSignal(this.translate.onLangChange.pipe(map((event) => event.lang)), {
    initialValue: this.translate.currentLang ?? 'fa',
  });

  constructor() {
    void this.loadVersions();
  }

  text(framework: Framework): FrameworkText {
    return this.lang() === 'en' ? framework.en : framework.fa;
  }

  // Uses fetch rather than HttpClient so a failure doesn't trigger the app's
  // HTTP interceptor (alerts, 404 redirect). On any failure the fallback stays.
  private async loadVersions(): Promise<void> {
    try {
      const response = await fetch(environment.VERSIONS_URL, { cache: 'no-cache' });
      if (!response.ok) return;
      const data = (await response.json()) as VersionsResponse;
      const fresh = Object.entries(data.versions ?? {}).filter(
        ([, version]) => typeof version === 'string' && version.trim() !== '',
      );
      if (!fresh.length) return;
      this.versions.update((current) => ({ ...current, ...Object.fromEntries(fresh) }));
      if (data.updatedOn) this.updatedOn.set(data.updatedOn);
    } catch {
      // Offline or unreachable: keep the fallback versions
    }
  }
}
