import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { JugEvent } from '../../../interfaces/event';
import { EventCardComponent } from './event-card.component';

describe('EventCardComponent image', () => {
  function image(event: Partial<JugEvent>) {
    TestBed.configureTestingModule({
      imports: [EventCardComponent, TranslateModule.forRoot()],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(EventCardComponent);
    fixture.componentRef.setInput('event', {
      subject: 'A', code: 'A', startDate: '2027-01-01T10:00:00Z', endDate: '2027-01-01T12:00:00Z',
      eventType: { id: 1, name: 'Meetup', code: 'MEETUP' }, thumbnail: null, ...event,
    });
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('img').getAttribute('src');
  }

  const types: [type: string, bytes: number[]][] = [
    ['jpeg', [0xff, 0xd8, 0xff, 0xe0]],
    ['png', [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]],
    ['webp', [0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x45, 0x42, 0x50]],
  ];
  for (const [type, bytes] of types) {
    it(`is the ${type} thumbnail of the event`, () => {
      const thumbnail = btoa(String.fromCharCode(...bytes));
      expect(image({ thumbnail })).toBe(`data:image/${type};base64,${thumbnail}`);
    });
  }

  it('is the logo when there is no image', () => {
    expect(image({})).toBe('/iduke/iduke-256.png');
  });

  it('is the logo when the thumbnail is not a known image type', () => {
    expect(image({ thumbnail: btoa('<svg></svg>') })).toBe('/iduke/iduke-256.png');
  });
});
