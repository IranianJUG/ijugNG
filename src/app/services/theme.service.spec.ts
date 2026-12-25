import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  const root = document.documentElement;
  let store: jasmine.Spy;

  beforeEach(() => (store = spyOn(Storage.prototype, 'setItem')));
  afterEach(() => delete root.dataset['theme']);

  it('starts with the style of the page', () => {
    root.dataset['theme'] = 'night';
    expect(TestBed.inject(ThemeService).dark()).toBeTrue();
  });

  it('changes the style and remembers it', () => {
    root.dataset['theme'] = 'winter';
    const service = TestBed.inject(ThemeService);

    service.toggle();
    expect(service.dark()).toBeTrue();
    expect(root.dataset['theme']).toBe('night');
    expect(store).toHaveBeenCalledWith('theme', 'night');

    service.toggle();
    expect(service.dark()).toBeFalse();
    expect(root.dataset['theme']).toBe('winter');
    expect(store).toHaveBeenCalledWith('theme', 'winter');
  });
});
