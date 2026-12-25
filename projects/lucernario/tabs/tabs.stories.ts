import { moduleMetadata } from '@storybook/angular-vite';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LC_TABS, LcTabGroup, LcTab, LcTabNavBar, LcTabLink } from '@xutyxd/lucernario/tabs';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Tabs',
  component: LcTabGroup,
  subcomponents: { LcTab, LcTabNavBar, LcTabLink },
  decorators: [moduleMetadata({ imports: [...LC_TABS, LcIcon] })],
  parameters: {
    docs: {
      description: {
        component:
          'Row of tabs: the selected one is a tinted pill. `lc-tab-group` for in-page panels, ' +
          '`nav[lc-tab-nav-bar]` + `a[lc-tab-link]` for routes. Import `LC_TABS` from `@xutyxd/lucernario/tabs`.',
      },
    },
  },
});

export const Group = meta.story({
  render: () => ({
    props: { index: 0 },
    template: `
      <lc-tab-group [(selectedIndex)]="index" aria-label="Account settings">
        <span lcTabGroupAside>AAL2 VERIFIED</span>
        <lc-tab label="Security"><p>Passkeys, hardware keys and active sessions.</p></lc-tab>
        <lc-tab label="Profile"><p>Name, email and locale.</p></lc-tab>
        <lc-tab>
          <ng-template lcTabLabel><lc-icon>key</lc-icon> API keys</ng-template>
          <ng-template lcTabContent><p>Rendered only when selected.</p></ng-template>
        </lc-tab>
        <lc-tab label="Billing" disabled><p>Billing</p></lc-tab>
      </lc-tab-group>`,
  }),
});

export const Stretched = meta.story({
  render: () => ({
    template: `
      <lc-tab-group stretch style="max-width: 420px">
        <lc-tab label="Sign in"><p>Sign-in form</p></lc-tab>
        <lc-tab label="Register"><p>Registration form</p></lc-tab>
      </lc-tab-group>`,
  }),
});

export const NavBar = meta.story({
  name: 'Nav bar',
  render: () => ({
    props: { active: 'security' },
    template: `
      <nav lc-tab-nav-bar aria-label="Account">
        @for (link of ['security', 'profile', 'keys']; track link) {
          <a lc-tab-link href="#" [active]="active === link" (click)="$event.preventDefault(); active = link">{{ link }}</a>
        }
      </nav>`,
  }),
});
