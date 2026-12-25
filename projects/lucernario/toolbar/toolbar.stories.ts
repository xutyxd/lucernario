import { moduleMetadata } from '@storybook/angular-vite';
import { LcBadge, LcDot } from '@xutyxd/lucernario/badge';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LC_TOOLBAR, LcToolbar } from '@xutyxd/lucernario/toolbar';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Toolbar',
  component: LcToolbar,
  decorators: [moduleMetadata({ imports: [...LC_TOOLBAR, LcButton, LcIconButton, LcIcon, LcDot, LcBadge] })],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Header and footer of a page. `[lcToolbarBrand]` for the wordmark, ' +
          '`[lcToolbarSpacer]` to push items apart. Import `LC_TOOLBAR` from `@xutyxd/lucernario/toolbar`.',
      },
    },
  },
});

export const Header = meta.story({
  render: () => ({
    template: `
      <lc-toolbar maxWidth="1040px">
        <span lcToolbarBrand><lc-dot /> Vitral</span>
        <span class="lc-label-md">Beta</span>
        <span lcToolbarSpacer></span>
        <lc-badge color="primary">AAL2</lc-badge>
        <button lc-icon-button="text" aria-label="Sign out"><lc-icon>logout</lc-icon></button>
      </lc-toolbar>`,
  }),
});

export const Footer = meta.story({
  render: () => ({
    template: `
      <lc-toolbar position="bottom" maxWidth="1040px">
        <span class="lc-caption">Vitral 1.0</span>
        <span lcToolbarSpacer></span>
        <a lc-button="text" size="sm" href="#">Privacy</a>
        <a lc-button="text" size="sm" href="#">Status</a>
      </lc-toolbar>`,
  }),
});
