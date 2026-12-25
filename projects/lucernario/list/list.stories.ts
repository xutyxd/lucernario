import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { LcBadge } from '@xutyxd/lucernario/badge';
import { LcIcon } from '@xutyxd/lucernario/icon';
import {
  LC_LIST,
  LcList,
  LcListItem,
  LcSelectionList,
  LcListOption,
} from '@xutyxd/lucernario/list';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/List',
  component: LcList,
  subcomponents: { LcListItem, LcSelectionList, LcListOption },
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, ...LC_LIST, LcIcon, LcBadge] })],
  parameters: {
    docs: {
      description: {
        component:
          '`lc-list` for rows, `lc-nav-list` for links, `lc-selection-list` (on `@angular/cdk/listbox`) ' +
          'for keyboard-navigable choices bound to forms. Import `LC_LIST` from `@xutyxd/lucernario/list`.',
      },
    },
  },
});

export const Basic = meta.story({
  render: () => ({
    template: `
      <lc-list style="max-width: 520px">
        <div lcSubheader>Connected devices</div>
        <lc-list-item>
          <lc-icon lcListItemIcon>key</lc-icon>
          <span lcListItemTitle>YubiKey 5C NFC</span>
          <span lcListItemLine>Registered 2026-11-02 · last used today</span>
          <lc-badge lcListItemMeta color="secondary">FIDO2</lc-badge>
        </lc-list-item>
        <lc-list-item>
          <lc-icon lcListItemIcon>fingerprint</lc-icon>
          <span lcListItemTitle>MacBook Touch ID</span>
          <span lcListItemLine>Registered 2026-06-14</span>
          <span lcListItemMeta>Passkey</span>
        </lc-list-item>
      </lc-list>`,
  }),
});

export const SelectionList = meta.story({
  name: 'Selection list',
  render: () => ({
    props: { scopes: new FormControl(['identities:read']) },
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <lc-selection-list multiple [formControl]="scopes" aria-label="API key scopes">
          <lc-list-option value="identities:read"><span lcListItemTitle>identities:read</span><span lcListItemLine>List and read identities</span></lc-list-option>
          <lc-list-option value="identities:write"><span lcListItemTitle>identities:write</span><span lcListItemLine>Create and update identities</span></lc-list-option>
          <lc-list-option value="sessions:revoke"><span lcListItemTitle>sessions:revoke</span><span lcListItemLine>End sessions</span></lc-list-option>
          <lc-list-option value="admin" disabled><span lcListItemTitle>admin</span><span lcListItemLine>Requires owner role</span></lc-list-option>
        </lc-selection-list>
        <lc-selection-list aria-label="Default factor" [value]="['totp']">
          <lc-list-option value="totp">Authenticator app</lc-list-option>
          <lc-list-option value="passkey">Passkey</lc-list-option>
        </lc-selection-list>
        <span class="lc-code-sm">scopes: {{ scopes.value }}</span>
      </div>`,
  }),
});
