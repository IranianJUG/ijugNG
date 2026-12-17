import {ApplicationConfig, importProvidersFrom, provideZoneChangeDetection} from '@angular/core';
import {provideRouter, withComponentInputBinding} from '@angular/router';

import { routes } from './app.routes';
import {TranslateModule} from "@ngx-translate/core";
import {provideHttpClient, withInterceptors, withInterceptorsFromDi, withXhr} from "@angular/common/http";
import {provideLoadingBarInterceptor} from "@ngx-loading-bar/http-client";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {
  provideAnimationsAsync
} from "@angular/platform-browser/animations/async";
import {httpInterceptor} from "./http.interceptor";
import {tokenInterceptor} from "./token.interceptor";


export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    importProvidersFrom([TranslateModule.forRoot()]),
    provideRouter(routes, withComponentInputBinding()),
    provideLoadingBarInterceptor(),
    importProvidersFrom(BrowserAnimationsModule),
    provideHttpClient(
      withXhr(),
      withInterceptorsFromDi(),
      withInterceptors([httpInterceptor, tokenInterceptor]),
    ),
    provideAnimationsAsync(),

  ]
};
