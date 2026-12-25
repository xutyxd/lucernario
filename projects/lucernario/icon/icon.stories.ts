import { moduleMetadata } from '@storybook/angular-vite';
import { LcDivider } from '@xutyxd/lucernario/divider';
import { LcIcon } from '@xutyxd/lucernario/icon';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Icon & divider',
  component: LcIcon,
  subcomponents: { LcDivider },
  decorators: [moduleMetadata({ imports: [LcIcon, LcDivider] })],
  parameters: {
    docs: {
      description: {
        component:
          'Material Symbols Outlined, shipped inside the package (`@xutyxd/lucernario/fonts.css`). ' +
          'Icons are decorative unless you give them an `aria-label`. Import from `@xutyxd/lucernario/icon` and `@xutyxd/lucernario/divider`.',
      },
    },
  },
  args: { name: 'passkey', fill: false, weight: 300, size: 24 } as Record<string, unknown>,
  argTypes: { weight: { control: { type: 'range', min: 200, max: 500, step: 100 } } },
});

export const Playground = meta.story({
  render: (args) => ({
    props: args,
    template: `<lc-icon [fill]="fill" [weight]="weight" [size]="size">{{ name }}</lc-icon>`,
  }),
});

export const Gallery = meta.story({
  render: () => ({
    props: {
      icons: ['key', 'passkey', 'fingerprint', 'lock', 'lock_open', 'shield', 'verified_user', 'devices',
        'logout', 'refresh', 'content_copy', 'visibility', 'visibility_off', 'mail', 'warning', 'error',
        'check_circle', 'info', 'settings', 'person', 'schedule', 'calendar_month', 'search', 'delete'],
    },
    template: `
      <div class="lc-story-stack">
        <div class="lc-story-row">
          @for (icon of icons; track icon) { <lc-icon [size]="24">{{ icon }}</lc-icon> }
        </div>
        <div class="lc-story-row">
          @for (icon of icons.slice(0, 12); track icon) { <lc-icon fill [size]="24">{{ icon }}</lc-icon> }
        </div>
      </div>`,
  }),
});

export const Dividers = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <span>Seam</span>
        <lc-divider />
        <span>Strong seam</span>
        <lc-divider strong />
        <div class="lc-story-row" style="height: 32px">
          <span>Left</span><lc-divider vertical /><span>Right</span>
        </div>
      </div>`,
  }),
});
