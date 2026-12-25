import { moduleMetadata } from '@storybook/angular-vite';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LcDivider } from '@xutyxd/lucernario/divider';
import { LcIcon } from '@xutyxd/lucernario/icon';
import {
  LC_MENU,
  LcMenu,
  LcMenuItem,
  LcMenuItemCheckbox,
  LcMenuItemRadio,
  LcMenuTrigger,
  LcContextMenuTrigger,
} from '@xutyxd/lucernario/menu';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Menu',
  component: LcMenu,
  subcomponents: {
    LcMenuItem,
    LcMenuItemCheckbox,
    LcMenuItemRadio,
    LcMenuTrigger,
    LcContextMenuTrigger,
  },
  decorators: [moduleMetadata({ imports: [...LC_MENU, LcButton, LcIconButton, LcIcon, LcDivider] })],
  parameters: {
    docs: {
      description: {
        component:
          'Menus on `@angular/cdk/menu`: declare `lc-menu` in an `ng-template` and open it with ' +
          '`[lcMenuTriggerFor]` or `[lcContextMenuTriggerFor]`. Submenus, checkbox and radio items included. ' +
          'Import `LC_MENU` from `@xutyxd/lucernario/menu`.',
      },
    },
  },
});

export const Basic = meta.story({
  render: () => ({
    props: { notify: true, scheme: 'system' },
    template: `
      <div class="lc-story-row">
        <button lc-button [lcMenuTriggerFor]="actions"><lc-icon>more_horiz</lc-icon> Key actions</button>
      </div>
      <ng-template #actions>
        <lc-menu>
          <div lcMenuHeader>DSC_0481.arw</div>
          <button lc-menu-item><lc-icon>edit</lc-icon> Rename <span lcMenuItemMeta>⌘R</span></button>
          <button lc-menu-item [lcMenuTriggerFor]="more"><lc-icon>tune</lc-icon> Preferences</button>
          <button lc-menu-item disabled><lc-icon>sync</lc-icon> Re-register</button>
          <lc-divider />
          <button lc-menu-item color="error"><lc-icon>delete</lc-icon> Remove key</button>
        </lc-menu>
      </ng-template>
      <ng-template #more>
        <lc-menu>
          <button lc-menu-item-checkbox [checked]="notify" (triggered)="notify = !notify">Notify on use</button>
          <lc-divider />
          <div lcMenuGroup>
            @for (s of ['light', 'dark', 'system']; track s) {
              <button lc-menu-item-radio [checked]="scheme === s" (triggered)="scheme = s">{{ s }}</button>
            }
          </div>
        </lc-menu>
      </ng-template>`,
  }),
});

export const ContextMenu = meta.story({
  name: 'Context menu',
  render: () => ({
    template: `
      <div [lcContextMenuTriggerFor]="ctx" tabindex="0"
        style="display: grid; place-items: center; height: 160px; border: 1px dashed var(--lc-outline); border-radius: var(--lc-radius-md)">
        Right-click here
      </div>
      <ng-template #ctx>
        <lc-menu>
          <button lc-menu-item><lc-icon>content_copy</lc-icon> Copy session id</button>
          <button lc-menu-item color="error"><lc-icon>logout</lc-icon> Revoke</button>
        </lc-menu>
      </ng-template>`,
  }),
});
