import { moduleMetadata } from '@storybook/angular-vite';
import { LcBadge } from '@xutyxd/lucernario/badge';
import { LcButton } from '@xutyxd/lucernario/button';
import { LC_CARD, LcCard, LcCardHeader, LcCardActions } from '@xutyxd/lucernario/card';
import { LcIcon } from '@xutyxd/lucernario/icon';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Card',
  component: LcCard,
  subcomponents: { LcCardHeader, LcCardActions },
  decorators: [moduleMetadata({ imports: [...LC_CARD, LcButton, LcBadge, LcIcon] })],
  parameters: {
    docs: {
      description: {
        component:
          'Cartridge cards: `raised` (bevel + hard shadow), `well` (recessed) or `outlined`. ' +
          'Header strip, content and actions slots. Import `LC_CARD` from `@xutyxd/lucernario/card`.',
      },
    },
  },
});

export const Appearances = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-grid">
        @for (appearance of ['raised', 'well', 'outlined']; track appearance) {
          <lc-card [appearance]="appearance">
            <lc-card-content>
              <span lcCardMeta>{{ appearance }}</span>
              <h3 lcCardTitle>Recovery codes</h3>
              <p lcCardSubtitle>8 of 10 codes left. Store them offline.</p>
            </lc-card-content>
          </lc-card>
        }
      </div>`,
  }),
});

export const WithHeaderAndActions = meta.story({
  name: 'Header & actions',
  render: () => ({
    template: `
      <lc-card style="max-width: 460px">
        <lc-card-header>
          <span>Connected devices</span>
          <lc-badge color="secondary">2 keys</lc-badge>
        </lc-card-header>
        <lc-card-content>
          <h3 lcCardTitle>YubiKey 5C NFC</h3>
          <p lcCardSubtitle>Registered 2026-11-02 · Last used today</p>
        </lc-card-content>
        <lc-card-actions>
          <button lc-button>Rename</button>
          <button lc-button="tonal" color="error">Remove key</button>
        </lc-card-actions>
      </lc-card>`,
  }),
});

export const ColoredHeader = meta.story({
  name: 'Colored header',
  render: () => ({
    template: `
      <lc-card style="max-width: 460px">
        <lc-card-header color="tertiary">Almost full</lc-card-header>
        <lc-card-content>
          <p lcCardSubtitle>Too many attempts. Try again in 04:59.</p>
        </lc-card-content>
      </lc-card>`,
  }),
});

export const Interactive = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-grid">
        <button lc-card interactive>
          <lc-card-content>
            <lc-icon>passkey</lc-icon>
            <h3 lcCardTitle>Add a passkey</h3>
            <p lcCardSubtitle>Sign in with your device.</p>
          </lc-card-content>
        </button>
        <a lc-card interactive href="#">
          <lc-card-content>
            <lc-icon>key</lc-icon>
            <h3 lcCardTitle>Register a hardware key</h3>
            <p lcCardSubtitle>FIDO2 / WebAuthn.</p>
          </lc-card-content>
        </a>
      </div>`,
  }),
});
