import { TranslateService } from '@ngx-translate/core';
import { PersianDatePipe } from './persian-date.pipe';

describe('PersianDatePipe', () => {
  const pipe = (currentLang: string) => new PersianDatePipe({ currentLang } as TranslateService);

  it('formats dates from the older API', () => {
    expect(pipe('en').transform('2027-01-01 10:00:00')).toBe('2027/01/01 10:00');
    expect(pipe('fa').transform('2027-01-01 10:00:00')).toBe('1405/10/11 10:00');
  });

  it('formats ISO dates from the event API in local time', () => {
    const iso = new Date(2027, 0, 1, 10, 0).toISOString();
    expect(pipe('en').transform(iso)).toBe('2027/01/01 10:00');
    expect(pipe('fa').transform(iso, 'jYYYY/jMM/jDD')).toBe('1405/10/11');
  });

  it('returns unreadable values unchanged', () => {
    expect(pipe('en').transform('soon')).toBe('soon');
    expect(pipe('en').transform('')).toBe('');
  });
});
