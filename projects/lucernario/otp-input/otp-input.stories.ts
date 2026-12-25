import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcOtpInput } from '@xutyxd/lucernario/otp-input';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/OTP input',
  component: LcOtpInput,
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, LcOtpInput, ...LC_FORM_FIELD_DIRECTIVES] })],
  parameters: {
    docs: {
      description: {
        component:
          'One-time code counter: digit cells in groups. Handles typing, paste, ' +
          'arrows, backspace and SMS autofill. Import from `@xutyxd/lucernario/otp-input`.',
      },
    },
  },
});

export const InFormField = meta.story({
  name: 'In a form field',
  render: () => ({
    props: { code: new FormControl('', [Validators.required, Validators.minLength(6)]), done: '' },
    template: `
      <lc-form-field style="max-width: 420px">
        <lc-label>Verification code</lc-label>
        <lc-otp-input [formControl]="code" (completed)="done = $event" />
        <lc-hint>Six digits from your authenticator app.</lc-hint>
        <lc-error>Enter all six digits.</lc-error>
      </lc-form-field>
      <p class="lc-code-sm">value: {{ code.value }} · completed: {{ done }}</p>`,
  }),
});

export const Alphanumeric = meta.story({
  render: () => ({
    template: `
      <lc-form-field style="max-width: 520px">
        <lc-label>Recovery code</lc-label>
        <lc-otp-input mode="alphanumeric" [length]="8" [groupSize]="4" />
      </lc-form-field>`,
  }),
});
