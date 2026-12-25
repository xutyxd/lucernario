import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { LcButtonToggle, LcButtonToggleGroup } from '@xutyxd/lucernario/button-toggle';
import { LcCheckbox } from '@xutyxd/lucernario/checkbox';
import { LcRadioButton, LcRadioGroup } from '@xutyxd/lucernario/radio';
import { LcSlideToggle } from '@xutyxd/lucernario/slide-toggle';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Selection controls',
  component: LcCheckbox,
  subcomponents: {
    LcRadioGroup,
    LcRadioButton,
    LcSlideToggle,
    LcButtonToggleGroup,
    LcButtonToggle,
  },
  decorators: [
    moduleMetadata({
      imports: [
        ReactiveFormsModule,
        LcCheckbox,
        LcRadioGroup,
        LcRadioButton,
        LcSlideToggle,
        LcButtonToggleGroup,
        LcButtonToggle,
      ],
    }),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Checkbox, radio, slide toggle and button toggle. All work with reactive and template forms. ' +
          'Entry points: `checkbox`, `radio`, `slide-toggle`, `button-toggle`.',
      },
    },
  },
});

export const Checkboxes = meta.story({
  render: () => ({
    props: { remember: new FormControl(true) },
    template: `
      <div class="lc-story-stack">
        <lc-checkbox [formControl]="remember">Remember this device for 30 days</lc-checkbox>
        <lc-checkbox [indeterminate]="true">Some scopes granted</lc-checkbox>
        <lc-checkbox color="secondary" [checked]="true">Use passkey by default</lc-checkbox>
        <lc-checkbox disabled>Disabled</lc-checkbox>
        <lc-checkbox labelPosition="before">Label before</lc-checkbox>
        <span class="lc-code-sm">remember: {{ remember.value }}</span>
      </div>`,
  }),
});

export const Radios = meta.story({
  render: () => ({
    props: { method: new FormControl('totp') },
    template: `
      <div class="lc-story-stack">
        <lc-radio-group [formControl]="method" aria-label="Second factor">
          <lc-radio-button value="totp">Authenticator app (TOTP)</lc-radio-button>
          <lc-radio-button value="passkey">Passkey</lc-radio-button>
          <lc-radio-button value="sms" disabled>SMS (disabled by policy)</lc-radio-button>
        </lc-radio-group>
        <lc-radio-group orientation="horizontal" color="secondary" aria-label="Region" value="jp">
          <lc-radio-button value="jp">JP</lc-radio-button>
          <lc-radio-button value="eu">EU</lc-radio-button>
          <lc-radio-button value="us">US</lc-radio-button>
        </lc-radio-group>
        <span class="lc-code-sm">method: {{ method.value }}</span>
      </div>`,
  }),
});

export const SlideToggles = meta.story({
  name: 'Slide toggles',
  render: () => ({
    template: `
      <div class="lc-story-stack">
        <lc-slide-toggle [checked]="true">Require passkey for admin actions</lc-slide-toggle>
        <lc-slide-toggle color="secondary">Notify on new sign-in</lc-slide-toggle>
        <lc-slide-toggle disabled>Disabled</lc-slide-toggle>
      </div>`,
  }),
});

export const ButtonToggles = meta.story({
  name: 'Button toggles',
  render: () => ({
    props: { scheme: new FormControl('system'), days: new FormControl(['mon', 'wed']) },
    template: `
      <div class="lc-story-stack">
        <lc-button-toggle-group [formControl]="scheme" aria-label="Color scheme">
          <lc-button-toggle value="light">Light</lc-button-toggle>
          <lc-button-toggle value="dark">Dark</lc-button-toggle>
          <lc-button-toggle value="system">System</lc-button-toggle>
        </lc-button-toggle-group>
        <lc-button-toggle-group multiple [formControl]="days" aria-label="Days">
          @for (d of ['mon', 'tue', 'wed', 'thu', 'fri']; track d) {
            <lc-button-toggle [value]="d">{{ d }}</lc-button-toggle>
          }
        </lc-button-toggle-group>
        <span class="lc-code-sm">scheme: {{ scheme.value }} · days: {{ days.value }}</span>
      </div>`,
  }),
});
