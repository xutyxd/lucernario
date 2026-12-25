import { TestBed } from '@angular/core/testing';
import { LcTheme } from './theme';

describe('LcTheme', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('lc-dark', 'lc-light');
  });

  it('forces a scheme with a class on <html> and remembers it', () => {
    const theme = TestBed.inject(LcTheme);
    theme.setMode('dark');
    TestBed.tick();
    expect(document.documentElement.classList.contains('lc-dark')).toBe(true);
    expect(theme.scheme()).toBe('dark');
    expect(localStorage.getItem('lc-theme')).toBe('dark');
  });

  it('follows the system when mode is system', () => {
    const theme = TestBed.inject(LcTheme);
    theme.setMode('system');
    TestBed.tick();
    const classes = document.documentElement.classList;
    expect(classes.contains('lc-dark') || classes.contains('lc-light')).toBe(false);
    expect(theme.scheme()).toBe('light'); // matchMedia mock reports light
  });

  it('toggles between light and dark', () => {
    const theme = TestBed.inject(LcTheme);
    theme.setMode('light');
    theme.toggle();
    expect(theme.mode()).toBe('dark');
  });
});
