import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import {
  LC_DATEPICKER,
  LcCalendar,
  LcDatepicker,
  LcDatepickerInput,
  LcDatepickerToggle,
} from '@xutyxd/lucernario/datepicker';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcInput } from '@xutyxd/lucernario/input';
import preview from '../.storybook/preview';

const today = new Date();
const inDays = (days: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + days);

const meta = preview.meta({
  title: 'Components/Datepicker',
  component: LcDatepicker,
  subcomponents: { LcDatepickerInput, LcDatepickerToggle, LcCalendar },
  decorators: [
    moduleMetadata({ imports: [ReactiveFormsModule, ...LC_DATEPICKER, LcCalendar, LcInput, ...LC_FORM_FIELD_DIRECTIVES] }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Text input plus popup calendar (month, year and multi-year views, full keyboard support). ' +
          'Dates go through `LcDateAdapter`: the default uses native `Date` and `Intl`; provide your own ' +
          'for other date libraries. Validation errors: `lcDatepickerParse`, `lcDatepickerMin`, ' +
          '`lcDatepickerMax`, `lcDatepickerFilter`. Import from `@xutyxd/lucernario/datepicker`.',
      },
    },
  },
});

export const InFormField = meta.story({
  name: 'In a form field',
  render: () => ({
    props: {
      expires: new FormControl<Date | null>(inDays(30)),
      min: today,
      max: inDays(365),
      weekdays: (d: Date) => d.getDay() !== 0 && d.getDay() !== 6,
    },
    template: `
      <lc-form-field style="max-width: 360px">
        <lc-label>Expires on</lc-label>
        <input lcInput [lcDatepickerInput]="picker" [formControl]="expires" [min]="min" [max]="max"
          [lcDatepickerFilter]="weekdays" />
        <lc-datepicker-toggle lcSuffix [for]="picker" />
        <lc-datepicker #picker />
        <lc-hint>Weekdays within the next year.</lc-hint>
        @if (expires.hasError('lcDatepickerParse')) { <lc-error>Not a date.</lc-error> }
        @else if (expires.hasError('lcDatepickerMin')) { <lc-error>Must be in the future.</lc-error> }
        @else if (expires.hasError('lcDatepickerFilter')) { <lc-error>Pick a weekday.</lc-error> }
        @else { <lc-error>Out of range.</lc-error> }
      </lc-form-field>
      <p class="lc-code-sm">value: {{ expires.value?.toDateString() ?? 'null' }}</p>`,
  }),
});

export const SoftToggle = meta.story({
  name: 'Soft toggle',
  render: () => ({
    template: `
      <lc-form-field style="max-width: 360px">
        <lc-label>From</lc-label>
        <input lcInput [lcDatepickerInput]="picker" placeholder="Pick a date" />
        <lc-datepicker-toggle lcFieldAction appearance="soft" [for]="picker" />
        <lc-datepicker #picker startView="multi-year" />
      </lc-form-field>`,
  }),
});

export const InlineCalendar = meta.story({
  name: 'Inline calendar',
  render: () => ({
    props: { selected: today },
    template: `
      <div style="display: inline-block; border: 1px solid var(--lc-outline); border-radius: var(--lc-radius-md); background: var(--lc-surface-container)">
        <lc-calendar [(selected)]="selected" />
      </div>
      <p class="lc-code-sm">selected: {{ selected?.toDateString() }}</p>`,
  }),
});
