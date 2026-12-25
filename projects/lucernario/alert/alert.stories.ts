import { moduleMetadata } from '@storybook/angular-vite';
import { LcAlert } from '@xutyxd/lucernario/alert';
import { LcButton } from '@xutyxd/lucernario/button';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Alert',
  component: LcAlert,
  decorators: [moduleMetadata({ imports: [LcAlert, LcButton] })],
  args: { color: 'secondary', heading: 'Passkey ready', dismissible: false },
  argTypes: { color: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'success', 'error', 'neutral'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Inline banner. `error` and `tertiary` use `role="alert"`, the rest `role="status"`. ' +
          'Import from `@xutyxd/lucernario/alert`.',
      },
    },
  },
});

export const Playground = meta.story({
  render: (args) => ({
    props: args,
    template: `<lc-alert [color]="color" [heading]="heading" [dismissible]="dismissible" style="max-width: 520px">
      This device can sign in without a password.</lc-alert>`,
  }),
});

export const Colors = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-stack" style="max-width: 520px">
        <lc-alert color="primary" heading="Identity verified">Your email address is confirmed.</lc-alert>
        <lc-alert color="secondary" heading="Passkey available">Use Touch ID on this device to continue.</lc-alert>
        <lc-alert color="tertiary" heading="Rate limited">Too many attempts. Try again in 04:59.</lc-alert>
        <lc-alert color="error" heading="Invalid credentials" dismissible>
          The email or password is wrong. Check both and try again.
        </lc-alert>
        <lc-alert color="neutral">Session expires at 18:00 JST.</lc-alert>
      </div>`,
  }),
});
