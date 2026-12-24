import { Pipe, PipeTransform } from '@angular/core';
import moment from 'jalali-moment';
import { TranslateService } from '@ngx-translate/core';

@Pipe({
  name: 'persianDate',
  standalone: true,
  pure: false,
})
export class PersianDatePipe implements PipeTransform {
  constructor(private readonly translate: TranslateService) {}

  transform(value: string, format: string = 'jYYYY/jMM/jDD HH:mm'): string {
    if (!value) return '';

    const isPersian = this.translate.currentLang === 'fa';
    const localizedFormat = isPersian ? format : format.replace(/j(?=[YMD])/g, '');
    // Accepts ISO 8601 (event API) and 'YYYY-MM-DD HH:mm:ss' (older API). jalali-moment cannot
    // parse ISO strings with a time zone itself, so the browser does it.
    const parsedDate = moment(new Date(value.replace(' ', 'T')));
    return parsedDate.isValid()
      ? parsedDate.locale(isPersian ? 'fa' : 'en').format(localizedFormat)
      : value;
  }
}
