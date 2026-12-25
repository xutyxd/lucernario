import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  computed,
  DestroyRef,
  effect,
  EnvironmentProviders,
  inject,
  Injectable,
  InjectionToken,
  makeEnvironmentProviders,
  PLATFORM_ID,
  provideAppInitializer,
  signal,
} from '@angular/core';

/** `system` follows `prefers-color-scheme`; `light` and `dark` force a scheme. */
export type LcThemeMode = 'system' | 'light' | 'dark';

export interface LcThemeOptions {
  /** Mode used when nothing was persisted. Defaults to `system`. */
  defaultMode?: LcThemeMode;
  /** localStorage key used to persist the chosen mode. `null` disables persistence. */
  storageKey?: string | null;
}

export const LC_THEME_OPTIONS = new InjectionToken<LcThemeOptions>('LC_THEME_OPTIONS');

/**
 * Configures the theme service and applies the stored mode as soon as the app boots.
 *
 *   bootstrapApplication(App, { providers: [provideLcTheme({ defaultMode: 'dark' })] });
 */
export function provideLcTheme(options: LcThemeOptions = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: LC_THEME_OPTIONS, useValue: options },
    provideAppInitializer(() => void inject(LcTheme)),
  ]);
}

/**
 * Light/dark mode controller. Toggles `.lc-light` / `.lc-dark` on `<html>`;
 * with neither class the page follows the operating system.
 */
@Injectable({ providedIn: 'root' })
export class LcTheme {
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly options = inject(LC_THEME_OPTIONS, { optional: true }) ?? {};
  private readonly storageKey =
    this.options.storageKey === undefined ? 'lc-theme' : this.options.storageKey;
  private readonly systemDark = signal(false);

  /** Selected mode. */
  readonly mode = signal<LcThemeMode>(this.read() ?? this.options.defaultMode ?? 'system');

  /** Scheme actually in use after resolving `system`. */
  readonly scheme = computed(() => {
    const mode = this.mode();
    return mode === 'system' ? (this.systemDark() ? 'dark' : 'light') : mode;
  });

  constructor() {
    const media = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
    if (media) {
      this.systemDark.set(media.matches);
      const listener = (event: MediaQueryListEvent) => this.systemDark.set(event.matches);
      media.addEventListener('change', listener);
      inject(DestroyRef).onDestroy(() => media.removeEventListener('change', listener));
    }

    effect(() => {
      const mode = this.mode();
      const root = this.document.documentElement;
      root.classList.toggle('lc-dark', mode === 'dark');
      root.classList.toggle('lc-light', mode === 'light');
      this.write(mode);
    });
  }

  setMode(mode: LcThemeMode): void {
    this.mode.set(mode);
  }

  /** Switches to the opposite of the scheme currently on screen. */
  toggle(): void {
    this.mode.set(this.scheme() === 'dark' ? 'light' : 'dark');
  }

  private read(): LcThemeMode | null {
    if (!this.browser || !this.storageKey) return null;
    try {
      const value = localStorage.getItem(this.storageKey);
      return value === 'light' || value === 'dark' || value === 'system' ? value : null;
    } catch {
      return null;
    }
  }

  private write(mode: LcThemeMode): void {
    if (!this.browser || !this.storageKey) return;
    try {
      localStorage.setItem(this.storageKey, mode);
    } catch {
      // Storage can be unavailable (private mode, quotas). The mode still applies.
    }
  }
}
