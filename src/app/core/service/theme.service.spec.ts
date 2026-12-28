import { TestBed } from '@angular/core/testing';
import { THEME_STORAGE_KEY } from '../models/layout/theme';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  class FakeQuery extends EventTarget {
    matches = false;

    change(matches: boolean): void {
      this.matches = matches;
      this.dispatchEvent(new Event('change'));
    }
  }

  let query: FakeQuery;

  beforeEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY);
    query = new FakeQuery();
    vi.stubGlobal('matchMedia', () => query);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('opens with the theme of the device and follows it', () => {
    query.matches = true;
    const service = TestBed.inject(ThemeService);
    expect(service.theme()).toBe('light');
    query.change(false);
    expect(service.theme()).toBe('dark');
  });

  it('switches with the button, shows it on the page and remembers it', () => {
    const service = TestBed.inject(ThemeService);
    service.toggle();
    TestBed.tick();
    expect(service.theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('follows the device again after switching back', () => {
    const service = TestBed.inject(ThemeService);
    service.toggle();
    service.toggle();
    query.change(true);
    expect(service.theme()).toBe('light');
  });

  it('opens with the theme the visitor picked before', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    expect(TestBed.inject(ThemeService).theme()).toBe('light');
  });
});
