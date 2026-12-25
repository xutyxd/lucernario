import { moduleMetadata } from '@storybook/angular-vite';
import { LcFolder, LcSheets } from '@xutyxd/lucernario/folder';
import { LC_LIST } from '@xutyxd/lucernario/list';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Folder',
  component: LcFolder,
  subcomponents: { LcSheets },
  decorators: [moduleMetadata({ imports: [LcFolder, LcSheets, ...LC_LIST] })],
  parameters: {
    docs: {
      description: {
        component:
          'A folder that is a rule over tags, drawn with that rule: one sheet of opal glass per condition, two hues in ' +
          'a sheet when any of them is enough, and an empty sheet when something is left out. `lc-sheets` is the ' +
          'drawing alone. Import from `@xutyxd/lucernario/folder`.',
      },
    },
  },
});

export const Folders = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-grid">
        <a lc-folder href="#" name="Library" [count]="203" description="book" [all]="[['peach']]"></a>
        <a lc-folder href="#" name="Travel" [count]="1284" description="photo and travel" [all]="[['sky'], ['water']]"></a>
        <a lc-folder href="#" name="Invoices" [count]="96" description="invoice, 2025 or 2026, not work"
          [all]="[['sage'], ['peach', 'honey']]" [none]="['mist']"></a>
        <a lc-folder href="#" name="Wedding" [count]="930" description="wedding, photo or music, home, not private"
          [all]="[['rose'], ['sky', 'mauve'], ['lime']]" [none]="['mist']"></a>
        <a lc-folder href="#" name="Deep" [count]="7" description="five conditions"
          [all]="[['sky'], ['water'], ['sage'], ['honey'], ['coral']]"></a>
        <a lc-folder href="#" name="Everything but work" [count]="0" description="not work" [none]="['mist']"></a>
      </div>`,
  }),
});

export const AsIcon = meta.story({
  name: 'As an icon',
  render: () => ({
    template: `
      <lc-nav-list style="max-width: 320px">
        <a lc-list-item href="#" activated><lc-sheets size="sm" [all]="[['sky'], ['water']]" /><span lcListItemTitle>Travel</span></a>
        <a lc-list-item href="#"><lc-sheets size="sm" [all]="[['sky'], ['coral'], ['honey']]" /><span lcListItemTitle>Japan 2026</span></a>
        <a lc-list-item href="#"><lc-sheets size="sm" [all]="[['sage']]" [none]="['mist']" /><span lcListItemTitle>Invoices</span></a>
      </lc-nav-list>`,
  }),
});
