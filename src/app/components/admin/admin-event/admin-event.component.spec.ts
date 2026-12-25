import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { TranslateModule } from '@ngx-translate/core';
import { JugEvent } from '../../../interfaces/event';
import { AdminEventComponent } from './admin-event.component';

@Component({ template: '' })
class OtherPage {}

const event = (id: number, startDate: string, endDate = startDate) =>
  ({ id, subject: `Event ${id}`, code: `E-${id}`, startDate, endDate, thumbnail: '/9j/4A==' }) as JugEvent;
const OLD = event(1, '2020-01-01T10:00:00Z');
const NEW = event(2, '2099-01-01T10:00:00Z');
const CREATED = event(3, '2021-01-01T10:00:00Z');

describe('AdminEventComponent', () => {
  async function open(created?: JugEvent) {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        provideRouter([
          { path: '', component: OtherPage },
          { path: 'admin/events', component: AdminEventComponent },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    const harness = await RouterTestingHarness.create('/');
    await TestBed.inject(Router).navigate(['/admin/events'], { state: { created } });
    harness.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const page: HTMLElement = harness.fixture.nativeElement;
    const answer = (items: JugEvent[], totalPages = 1) => {
      const request = http.expectOne((r) => r.url.endsWith('/api/v1/events'));
      request.flush({ items, totalPages });
      harness.detectChanges();
      return request.request;
    };
    const names = () => [...page.querySelectorAll('tbody tr td:first-child')].map((cell) => cell.textContent?.trim());
    return { harness, http, page, answer, names };
  }

  it('lists events by date without images, and only ended ones accept uploads', async () => {
    const { page, answer, names } = await open();
    expect(answer([NEW, OLD]).params.get('sort')).toBe('-startDate');

    expect(names()).toEqual(['Event 2', 'Event 1']);
    expect(page.querySelector('img')).toBeNull();
    const buttons = [...page.querySelectorAll<HTMLButtonElement>('app-gallery-upload button')];
    expect(buttons.map((button) => button.disabled)).toEqual([true, false]);
    expect(page.querySelector('a.btn-secondary')?.getAttribute('href')).toBe('/admin/events/new');
    expect(page.querySelector('[role=status]')).toBeNull();
  });

  it('shows the event that was just added in its place, once, even when it is on a later page', async () => {
    const { page, answer, names } = await open(CREATED);
    answer([NEW], 2);
    expect(names()).toEqual(['Event 2', 'Event 3']);
    expect(page.querySelector('[role=status]')?.textContent).toContain('admin.saved');

    [...page.querySelectorAll('button')].find((b) => b.textContent?.includes('event.loadMore'))!.click();
    expect(answer([CREATED, OLD], 2).params.get('page')).toBe('1');
    expect(names()).toEqual(['Event 2', 'Event 3', 'Event 1']);
  });

  it('can retry when the events cannot be loaded', async () => {
    const { harness, http, page, answer, names } = await open();
    http.expectOne((r) => r.url.endsWith('/api/v1/events')).flush(null, { status: 500, statusText: 'error' });
    harness.detectChanges();
    page.querySelector<HTMLButtonElement>('[role=alert] button')!.click();
    answer([OLD]);
    expect(names()).toEqual(['Event 1']);
  });

  it('says when there are no events', async () => {
    const { page, answer } = await open();
    answer([]);
    expect(page.textContent).toContain('event.noEvents');
  });
});
