import { Injectable, signal } from '@angular/core';

const THEME_STORAGE_KEY = 'theme';

/**
 * Light (`winter`) or dark (`night`) style, kept in `data-theme` of the page.
 * The script in index.html sets the first value, so that the page never flashes in the wrong style.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = document.documentElement;
  private readonly isDark = signal(this.root.dataset['theme'] === 'night');
  readonly dark = this.isDark.asReadonly();

  /** Changes the style and remembers it for the next visit. */
  toggle(): void {
    const dark = !this.isDark();
    const theme = dark ? 'night' : 'winter';
    this.root.dataset['theme'] = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    this.isDark.set(dark);
  }
}
