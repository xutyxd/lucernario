import { moduleMetadata } from '@storybook/angular-vite';
import { LcMeter } from '@xutyxd/lucernario/meter';
import { LcProgressBar } from '@xutyxd/lucernario/progress-bar';
import { LcProgressSpinner } from '@xutyxd/lucernario/progress-spinner';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Progress & meter',
  component: LcProgressBar,
  subcomponents: { LcProgressSpinner, LcMeter },
  decorators: [moduleMetadata({ imports: [LcProgressBar, LcProgressSpinner, LcMeter] })],
  parameters: {
    docs: {
      description: {
        component:
          '`lc-progress-bar` (determinate, indeterminate, buffer, query), `lc-progress-spinner` ' +
          'and `lc-meter` (segments for quotas, steps or password strength). Each lives in its own entry point.',
      },
    },
  },
});

export const ProgressBars = meta.story({
  name: 'Progress bars',
  render: () => ({
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <lc-progress-bar aria-label="Upload" [value]="62" />
        <lc-progress-bar aria-label="Sync" mode="buffer" [value]="40" [buffer]="70" color="secondary" />
        <lc-progress-bar aria-label="Loading" mode="indeterminate" color="tertiary" />
        <lc-progress-bar aria-label="Querying" mode="query" />
      </div>`,
  }),
});

export const Spinners = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-row">
        <lc-progress-spinner aria-label="Loading" />
        <lc-progress-spinner aria-label="Loading" color="secondary" [diameter]="28" />
        <lc-progress-spinner aria-label="72 percent" mode="determinate" [value]="72" color="tertiary" [diameter]="56" />
      </div>`,
  }),
});

export const Meters = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <lc-meter label="Step 2 of 3" valueText="66%" [segments]="3" [value]="2" />
        <lc-meter appearance="inset" label="Password strength" valueText="Strong"
          [segments]="4" [value]="3" hint="12+ characters with mixed case, digits and a symbol." />
        <lc-meter appearance="inset" label="Password strength" valueText="Weak" color="error"
          [segments]="4" [value]="1" />
      </div>`,
  }),
});
