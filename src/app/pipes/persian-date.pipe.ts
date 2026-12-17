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
    const parsedDate = moment(value, ['YYYY-MM-DD HH:mm:ss', moment.ISO_8601], true);
    return parsedDate.isValid()
      ? parsedDate.locale(isPersian ? 'fa' : 'en').format(localizedFormat)
      : value;
  }
}
