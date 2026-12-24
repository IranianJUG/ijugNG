import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { environment } from '../../../../environments/environment';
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
      eventType: { id: 1, name: 'Meetup', code: 'MEETUP' }, thumbnail: null, gallery: [], ...event,
    });
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('img').getAttribute('src');
  }

  it('is the thumbnail, even when there is a gallery', () => {
    expect(image({ thumbnail: 'abc.png', gallery: ['https://example.com/b.jpg'] })).toBe(
      environment.EVENT_API_URL + '/images/abc.png',
    );
  });

  it('is the first gallery image when there is no thumbnail', () => {
    expect(image({ gallery: ['https://example.com/b.jpg'] })).toBe('https://example.com/b.jpg');
  });

  it('is the logo when there is no image', () => {
    expect(image({})).toBe('/iduke/iduke-256.png');
  });
});
