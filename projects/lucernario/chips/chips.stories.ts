import { moduleMetadata } from '@storybook/angular-vite';
import {
  LC_CHIPS,
  LcChipInputEvent,
  LcChip,
  LcChipSet,
  LcChipGrid,
  LcChipInput,
} from '@xutyxd/lucernario/chips';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Chips',
  component: LcChip,
  subcomponents: { LcChipSet, LcChipGrid, LcChipInput },
  decorators: [moduleMetadata({ imports: [...LC_CHIPS, ...LC_FORM_FIELD_DIRECTIVES, LcIcon] })],
  parameters: {
    docs: {
      description: {
        component:
          'Small pills for filters and entered values. `lc-chip-grid` + `[lcChipInputFor]` is a form-field ' +
          'control for lists of values. Import `LC_CHIPS` from `@xutyxd/lucernario/chips`.',
      },
    },
  },
});

export const ChipSet = meta.story({
  name: 'Chip set',
  render: () => ({
    template: `
      <lc-chip-set aria-label="Factors">
        <lc-chip>Password</lc-chip>
        <lc-chip color="secondary"><lc-icon>passkey</lc-icon> Passkey</lc-chip>
        <lc-chip color="primary">TOTP</lc-chip>
        <lc-chip color="tertiary">Expiring</lc-chip>
        <lc-chip disabled>SMS</lc-chip>
      </lc-chip-set>`,
  }),
});

export const InputGrid = meta.story({
  name: 'Chip input',
  render: () => ({
    props: {
      origins: ['https://example.com', 'https://photos.example.com'],
      add(event: LcChipInputEvent) {
        this['origins'] = [...this['origins'], event.value];
        event.clear();
      },
      remove(origin: string) {
        this['origins'] = this['origins'].filter((o: string) => o !== origin);
      },
    } as Record<string, any>,
    template: `
      <lc-form-field style="max-width: 520px">
        <lc-label>Allowed origins</lc-label>
        <lc-chip-grid #grid>
          @for (o of origins; track o) {
            <lc-chip removable (removed)="remove(o)">{{ o }}</lc-chip>
          }
          <input [lcChipInputFor]="grid" (chipTokenEnd)="add($event)" placeholder="Add origin…" />
        </lc-chip-grid>
        <lc-hint>Press Enter or comma to add. Backspace selects the last chip.</lc-hint>
      </lc-form-field>`,
  }),
});
