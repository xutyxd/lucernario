import { moduleMetadata } from '@storybook/angular-vite';
import { LcButton } from '@xutyxd/lucernario/button';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LC_LIST } from '@xutyxd/lucernario/list';
import { LC_SIDENAV, LcSidenav, LcSidenavContainer } from '@xutyxd/lucernario/sidenav';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Sidenav',
  component: LcSidenav,
  subcomponents: { LcSidenavContainer },
  decorators: [moduleMetadata({ imports: [...LC_SIDENAV, ...LC_LIST, LcButton, LcIcon] })],
  args: { mode: 'side', position: 'start' },
  argTypes: {
    mode: { control: 'inline-radio', options: ['side', 'push', 'over'] },
    position: { control: 'inline-radio', options: ['start', 'end'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Drawer layout. `side` sits beside the content, `push` shifts it, `over` floats with a scrim ' +
          '(focus trapped, Escape closes). `lcBreakpointMatches()` helps switch modes on narrow screens. ' +
          'Import `LC_SIDENAV` from `@xutyxd/lucernario/sidenav`.',
      },
    },
  },
});

export const Playground = meta.story({
  render: (args) => ({
    props: { ...args, opened: true },
    template: `
      <lc-sidenav-container style="height: 360px; border: 1px solid var(--lc-outline-variant); border-radius: var(--lc-radius-md)">
        <lc-sidenav [mode]="mode" [position]="position" [(opened)]="opened" aria-label="Console">
          <lc-nav-list>
            <div lcSubheader>Library</div>
            <a lc-list-item href="#" activated><lc-icon lcListItemIcon>shield</lc-icon><span lcListItemTitle>Security</span></a>
            <a lc-list-item href="#"><lc-icon lcListItemIcon>person</lc-icon><span lcListItemTitle>Profile</span></a>
            <a lc-list-item href="#"><lc-icon lcListItemIcon>key</lc-icon><span lcListItemTitle>API keys</span></a>
          </lc-nav-list>
        </lc-sidenav>
        <lc-sidenav-content style="padding: 24px">
          <button lc-button (click)="opened = !opened"><lc-icon>menu</lc-icon> Toggle drawer</button>
          <p>Main content. Mode: <code>{{ mode }}</code></p>
        </lc-sidenav-content>
      </lc-sidenav-container>`,
  }),
});
