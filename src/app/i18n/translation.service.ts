// Localization is based on '@ngx-translate/core';
// Please be familiar with official documentations first => https://github.com/ngx-translate/core

import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

export interface Locale {
  lang: string;
  data: any;
}

const LOCALIZATION_LOCAL_STORAGE_KEY = 'language';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  // Private properties
  private readonly langIds: string[] = [];

  constructor(private translate: TranslateService) {
    // add new langIds to the list
    this.translate.addLangs(['fa', 'en']);

    // this language will be used as a fallback when a translation isn't found in the current language
    this.translate.setDefaultLang('fa');
  }

  loadTranslations(...args: Locale[]): void {
    const locales = [...args];

    locales.forEach((locale) => {
      // use setTranslation() with the third argument set to true
      // to append translations instead of replacing them
      this.translate.setTranslation(locale.lang, locale.data, true);
      if (!this.langIds.includes(locale.lang)) this.langIds.push(locale.lang);
    });

    // add new languages to the list
    this.translate.addLangs(this.langIds);
    this.setLanguage(this.getSelectedLanguage());
  }

  setLanguage(lang: string): void {
    const selectedLanguage = this.langIds.includes(lang) ? lang : this.translate.getDefaultLang();
    this.translate.use(selectedLanguage);
    localStorage.setItem(LOCALIZATION_LOCAL_STORAGE_KEY, selectedLanguage);

    const root = document.documentElement;
    root.lang = selectedLanguage;
    root.dir = selectedLanguage === 'fa' ? 'rtl' : 'ltr';
    const title = this.translate.instant('app.title');
    document.title = title;
    document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content', title);
  }

  /**
   * Returns selected language
   */
  getSelectedLanguage(): string {
    const storedLanguage = localStorage.getItem(LOCALIZATION_LOCAL_STORAGE_KEY);
    return storedLanguage && ['fa', 'en'].includes(storedLanguage)
      ? storedLanguage
      : this.translate.getDefaultLang();
  }
}
