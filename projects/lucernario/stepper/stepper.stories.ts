import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { LcButton } from '@xutyxd/lucernario/button';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcInput } from '@xutyxd/lucernario/input';
import { LC_STEPPER, LcStepper, LcStep } from '@xutyxd/lucernario/stepper';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Stepper',
  component: LcStepper,
  subcomponents: { LcStep },
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, ...LC_STEPPER, ...LC_FORM_FIELD_DIRECTIVES, LcInput, LcButton] })],
  parameters: {
    docs: {
      description: {
        component:
          'Wizard with one segment per step, built on `@angular/cdk/stepper` (same API as `mat-stepper`: `linear`, ' +
          '`stepControl`, `optional`, `editable`). Import `LC_STEPPER` from `@xutyxd/lucernario/stepper`.',
      },
    },
  },
});

export const Linear = meta.story({
  render: () => ({
    props: {
      account: new FormGroup({ name: new FormControl('', Validators.required) }),
      email: new FormGroup({ email: new FormControl('', [Validators.required, Validators.email]) }),
    },
    template: `
      <lc-stepper linear label="New account" style="max-width: 520px">
        <lc-step [stepControl]="account" label="Account">
          <form [formGroup]="account" class="lc-story-stack" style="padding-top: 16px">
            <lc-form-field>
              <lc-label>Name</lc-label>
              <input lcInput formControlName="name" />
              <lc-error>Required.</lc-error>
            </lc-form-field>
            <div class="lc-story-row"><button lc-button="filled" lcStepperNext>Continue</button></div>
          </form>
        </lc-step>
        <lc-step [stepControl]="email" label="Email">
          <form [formGroup]="email" class="lc-story-stack" style="padding-top: 16px">
            <lc-form-field>
              <lc-label>Work email</lc-label>
              <input lcInput type="email" formControlName="email" />
              <lc-error>Enter a valid email.</lc-error>
            </lc-form-field>
            <div class="lc-story-row">
              <button lc-button lcStepperPrevious>Back</button>
              <button lc-button="filled" lcStepperNext>Continue</button>
            </div>
          </form>
        </lc-step>
        <lc-step label="Passkey" optional>
          <p>Register a passkey now or later from settings.</p>
          <div class="lc-story-row"><button lc-button lcStepperPrevious>Back</button></div>
        </lc-step>
      </lc-stepper>`,
  }),
});

export const Vertical = meta.story({
  render: () => ({
    template: `
      <lc-stepper orientation="vertical" style="max-width: 420px">
        <lc-step label="Verify email"><p>Code sent.</p><button lc-button lcStepperNext>Next</button></lc-step>
        <lc-step label="Set password"><p>12+ characters.</p><button lc-button lcStepperNext>Next</button></lc-step>
        <lc-step label="Done"><p>All set.</p></lc-step>
      </lc-stepper>`,
  }),
});
