import { moduleMetadata } from '@storybook/angular-vite';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LcIcon } from '@xutyxd/lucernario/icon';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Button',
  component: LcButton,
  subcomponents: { LcIconButton },
  decorators: [moduleMetadata({ imports: [LcButton, LcIconButton, LcIcon] })],
  argTypes: {
    appearanceInput: {
      name: 'lc-button',
      control: 'select',
      options: ['soft', 'filled', 'tonal', 'outlined', 'text'],
    },
    color: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'success', 'error', 'neutral'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  args: { appearanceInput: 'filled', color: 'primary', size: 'md', disabled: false, block: false },
  parameters: {
    docs: {
      description: {
        component:
          'Pills that give way slightly when pressed. `filled` is for the main action of a view. ' +
          'Import from `@xutyxd/lucernario/button`.',
      },
    },
  },
});

export const Playground = meta.story({
  render: (args) => ({
    props: args,
    template: `<button [lc-button]="appearanceInput" [color]="color" [size]="size" [disabled]="disabled"
      [block]="block">Upload</button>`,
  }),
});

export const Appearances = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-row">
        <button lc-button>Keep</button>
        <button lc-button="filled">Create</button>
        <button lc-button="tonal" color="secondary"><lc-icon>passkey</lc-icon> Use a passkey</button>
        <button lc-button="tonal" color="error">Close session</button>
        <button lc-button="outlined">Outlined</button>
        <button lc-button="text">Reset password</button>
      </div>`,
  }),
});

export const Colors = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-stack">
        @for (appearance of ['filled', 'tonal', 'outlined', 'text']; track appearance) {
          <div class="lc-story-row">
            @for (color of ['primary', 'secondary', 'tertiary', 'success', 'error', 'neutral']; track color) {
              <button [lc-button]="appearance" [color]="color">{{ color }}</button>
            }
          </div>
        }
      </div>`,
  }),
});

export const Sizes = meta.story({
  name: 'Sizes',
  render: () => ({
    template: `
      <div class="lc-story-stack">
        <div class="lc-story-row">
          <button lc-button="filled" size="sm">Small</button>
          <button lc-button="filled">Medium</button>
          <button lc-button="filled" size="lg">Large</button>
        </div>
        <div class="lc-story-row">
          <button lc-button>GitHub</button>
          <button lc-button>Google</button>
          <button lc-button>OIDC-SSO</button>
          <button lc-button="tonal" color="error" size="sm">Revoke</button>
          <button lc-button size="sm">Resend code</button>
        </div>
      </div>`,
  }),
});

export const IconButtons = meta.story({
  name: 'Icon buttons',
  render: () => ({
    template: `
      <div class="lc-story-row">
        <button lc-icon-button aria-label="Show"><lc-icon>visibility</lc-icon></button>
        <button lc-icon-button aria-label="Copy"><lc-icon>content_copy</lc-icon></button>
        <button lc-icon-button="filled" aria-label="Add"><lc-icon>add</lc-icon></button>
        <button lc-icon-button="tonal" color="error" aria-label="Delete"><lc-icon>delete</lc-icon></button>
        <button lc-icon-button="text" aria-label="Close"><lc-icon>close</lc-icon></button>
        <button lc-icon-button size="sm" aria-label="More"><lc-icon>more_vert</lc-icon></button>
      </div>`,
  }),
});

export const States = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-row">
        <button lc-button="filled" disabled>Disabled</button>
        <button lc-button disabled>Disabled soft</button>
        <a lc-button="text" href="#" disabled>Disabled link</a>
        <button lc-button="filled" block>Block (full width)</button>
      </div>`,
  }),
});
