import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { LcButton } from '@xutyxd/lucernario/button';
import { LcCopyButton } from '@xutyxd/lucernario/clipboard';
import { LcOption } from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD_DIRECTIVES, LcFormField } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LcInput, LcPasswordToggle } from '@xutyxd/lucernario/input';
import { LcSelect } from '@xutyxd/lucernario/select';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Form field',
  component: LcFormField,
  subcomponents: { LcInput, LcPasswordToggle, LcCopyButton },
  decorators: [
    moduleMetadata({
      imports: [
        ReactiveFormsModule,
        ...LC_FORM_FIELD_DIRECTIVES,
        LcInput,
        LcPasswordToggle,
        LcCopyButton,
        LcButton,
        LcIcon,
        LcSelect,
        LcOption,
      ],
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Labelled box around a control: `lcInput`, `lc-select`, `lc-chip-grid`, `lc-otp-input`… ' +
          'Slots: `lcPrefix`/`lcSuffix` (inside the box), `lcFieldAction` (buttons beside it), ' +
          '`lcLabelAside` (label row). Import from `@xutyxd/lucernario/form-field`.',
      },
    },
  },
});

export const TextInput = meta.story({
  name: 'Text input',
  render: () => ({
    props: { email: new FormControl('marta@example.com', [Validators.required, Validators.email]) },
    template: `
      <lc-form-field style="max-width: 420px">
        <lc-label>Email</lc-label>
        <input lcInput type="email" [formControl]="email" placeholder="you@example.com" />
        <lc-hint>Used to sign in on every device.</lc-hint>
        <lc-error>Enter a valid email address.</lc-error>
      </lc-form-field>`,
  }),
});

export const Password = meta.story({
  name: 'Password with buttons',
  render: () => ({
    props: { seed: 'JBSWY3DPEHPK3PXP' },
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <lc-form-field>
          <lc-label>Password</lc-label>
          <a lcLabelAside href="#">Reset password</a>
          <input lcInput mono type="password" value="light-from-above" #pass />
          <button lcPasswordToggle lcFieldAction [for]="pass"></button>
        </lc-form-field>
        <lc-form-field>
          <lc-label>Base32 seed key</lc-label>
          <input lcInput mono type="password" readonly [value]="seed" #secret />
          <button lcPasswordToggle lcFieldAction [for]="secret"></button>
          <button lcFieldAction [lcCopyButton]="seed"></button>
        </lc-form-field>
      </div>`,
  }),
});

export const PrefixSuffix = meta.story({
  name: 'Prefix & suffix',
  render: () => ({
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <lc-form-field>
          <lc-label>Search files</lc-label>
          <lc-icon lcPrefix>search</lc-icon>
          <input lcInput placeholder="Name, tag or camera" />
          <span lcSuffix class="lc-caption">⌘K</span>
        </lc-form-field>
        <lc-form-field>
          <lc-label>Notes</lc-label>
          <textarea lcInput rows="3" placeholder="Anything worth remembering…"></textarea>
        </lc-form-field>
      </div>`,
  }),
});

export const States = meta.story({
  render: () => ({
    props: {
      required: (() => {
        const c = new FormControl('', Validators.required);
        c.markAsTouched();
        return c;
      })(),
      disabled: new FormControl({ value: 'Tokyo', disabled: true }),
    },
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <lc-form-field>
          <lc-label>Work email</lc-label>
          <input lcInput [formControl]="required" />
          <lc-error>This field is required.</lc-error>
        </lc-form-field>
        <lc-form-field>
          <lc-label>Node</lc-label>
          <input lcInput [formControl]="disabled" />
        </lc-form-field>
      </div>`,
  }),
});

export const WithSelect = meta.story({
  name: 'With select',
  render: () => ({
    props: { region: new FormControl('osa') },
    template: `
      <lc-form-field style="max-width: 420px">
        <lc-label>Region</lc-label>
        <lc-select [formControl]="region" placeholder="Choose a node">
          <lc-option value="tyo">Tokyo</lc-option>
          <lc-option value="osa">Osaka</lc-option>
          <lc-option value="kyo">Kyoto</lc-option>
          <lc-option value="off" disabled>Sapporo · offline</lc-option>
        </lc-select>
      </lc-form-field>
      <p class="lc-code-sm">value: {{ region.value }}</p>`,
  }),
});
