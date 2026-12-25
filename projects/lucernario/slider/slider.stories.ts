import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { moduleMetadata } from '@storybook/angular-vite';
import { LcSlider } from '@xutyxd/lucernario/slider';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Slider',
  component: LcSlider,
  decorators: [moduleMetadata({ imports: [ReactiveFormsModule, LcSlider] })],
  args: { min: 0, max: 100, step: 1, value: 40, showValue: true, showTicks: false, disabled: false, color: 'primary' },
  argTypes: { color: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'success', 'error', 'neutral'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Fader on a native range input, so keyboard and screen readers work as usual. ' +
          'Import from `@xutyxd/lucernario/slider`.',
      },
    },
  },
});

export const Playground = meta.story({
  render: (args) => ({
    props: args,
    template: `<lc-slider aria-label="Level" [min]="min" [max]="max" [step]="step" [(value)]="value"
      [showValue]="showValue" [showTicks]="showTicks" [disabled]="disabled" [color]="color" style="max-width: 420px" />`,
  }),
});

export const SessionLifetime = meta.story({
  name: 'Session lifetime',
  render: () => ({
    props: { ttl: new FormControl(30), minutes: (v: number) => `${v} MIN` },
    template: `
      <div class="lc-story-stack" style="max-width: 420px">
        <span class="lc-caption" id="ttl-label">Idle timeout</span>
        <lc-slider aria-labelledby="ttl-label" [formControl]="ttl" [min]="5" [max]="60" [step]="5"
          showValue showTicks [displayWith]="minutes" color="secondary" />
      </div>`,
  }),
});
