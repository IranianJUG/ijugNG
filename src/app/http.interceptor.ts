import { HttpContextToken, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';

/** Set on requests whose caller shows errors itself: no alert, and no jump to another page. */
export const HANDLES_OWN_ERRORS = new HttpContextToken<boolean>(() => false);

const backendErrorKeys: Record<string, string> = {
  validation_errors: 'validation',
  user_not_found: 'userNotFound',
  otp_does_not_exist: 'invalidOtp',
  unauthenticated: 'unauthenticated',
  the_email_has_already_been_taken: 'emailTaken',
  the_mobile_has_already_been_taken: 'mobileTaken',
  the_national_code_has_already_been_taken: 'nationalCodeTaken',
};

function localizedError(translate: TranslateService, backendMessage?: unknown, fallback = 'requestFailed'): string {
  if (typeof backendMessage === 'string') {
    const key = backendMessage.trim().replace(/[.\s-]+/g, '_').toLowerCase();
    const translationKey = backendErrorKeys[key];
    if (translationKey) return translate.instant(`errors.${translationKey}`);
  }
  return translate.instant(`errors.${fallback}`);
}

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(HANDLES_OWN_ERRORS)) return next(req);

  const router = inject(Router);
  const translate = inject(TranslateService);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const response = error.error as { message?: unknown; data?: Record<string, unknown> } | null;
        switch (error.status) {
          case 404:
            void router.navigateByUrl('/errors/404');
            break;
          case 400: {
            const details = response?.data && Object.values(response.data)[0];
            const detail = Array.isArray(details) ? details[0] : response?.message;
            alert(localizedError(translate, detail));
            break;
          }
          case 401:
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            void router.navigateByUrl('/');
            alert(localizedError(translate, response?.message, 'unauthenticated'));
            break;
          default:
            alert(translate.instant('errors.requestFailed'));
        }
      }
      return throwError(() => error);
    }),
  );
};
