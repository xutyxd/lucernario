import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { LcOptgroup, LcOption } from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcSelect } from '@xutyxd/lucernario/select';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Select',
  component: LcSelect,
  subcomponents: { LcOption, LcOptgroup },
  decorators: [
    moduleMetadata({ imports: [ReactiveFormsModule, LcSelect, LcOption, LcOptgroup, ...LC_FORM_FIELD_DIRECTIVES] }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Listbox popup with keyboard navigation and typeahead. Single or `multiple`, groups with `lc-optgroup`, ' +
          'works inside or outside a form field. `lc-option` and `lc-optgroup` come from `@xutyxd/lucernario/core`.',
      },
    },
  },
});

export const Single = meta.story({
  render: () => ({
    props: { region: new FormControl('tyo') },
    template: `
      <lc-form-field style="max-width: 360px">
        <lc-label>Region</lc-label>
        <lc-select [formControl]="region">
          <lc-optgroup label="Japan">
            <lc-option value="tyo">Tokyo</lc-option>
            <lc-option value="osa">Osaka</lc-option>
            <lc-option value="kyo">Kyoto</lc-option>
          </lc-optgroup>
          <lc-optgroup label="Europe">
            <lc-option value="fra">Frankfurt · NODE-FRA-01</lc-option>
            <lc-option value="mad" disabled>Madrid · maintenance</lc-option>
          </lc-optgroup>
        </lc-select>
      </lc-form-field>
      <p class="lc-code-sm">value: {{ region.value }}</p>`,
  }),
});

export const Multiple = meta.story({
  render: () => ({
    props: { scopes: new FormControl(['openid', 'email']) },
    template: `
      <lc-form-field style="max-width: 360px">
        <lc-label>Permissions</lc-label>
        <lc-select multiple [formControl]="scopes" placeholder="Choose scopes">
          @for (s of ['openid', 'email', 'profile', 'offline_access', 'admin']; track s) {
            <lc-option [value]="s">{{ s }}</lc-option>
          }
        </lc-select>
      </lc-form-field>
      <p class="lc-code-sm">value: {{ scopes.value }}</p>`,
  }),
});

export const Standalone = meta.story({
  render: () => ({
    template: `
      <lc-select aria-label="Page size" value="25" style="width: 120px">
        <lc-option value="10">10</lc-option>
        <lc-option value="25">25</lc-option>
        <lc-option value="50">50</lc-option>
      </lc-select>`,
  }),
});
