import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  numberAttribute,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass } from '@xutyxd/lucernario/core';

export type LcProgressBarMode = 'determinate' | 'indeterminate' | 'buffer' | 'query';

const clamp = (v: number) => Math.max(0, Math.min(100, v || 0));

/**
 * Progress bar.
 *
 *   <lc-progress-bar [value]="66" aria-label="Upload" />
 *   <lc-progress-bar mode="indeterminate" />
 */
@Component({
  selector: 'lc-progress-bar',
  exportAs: 'lcProgressBar',
  template: `
    @if (mode() === 'buffer') {
      <div class="lc-progress-bar__buffer" [style.width.%]="buffer()"></div>
    }
    <div class="lc-progress-bar__fill" [style.width.%]="determinate() ? value() : null"></div>
  `,
  styleUrl: 'progress-bar.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'progressbar',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'determinate() ? value() : null',
    '[class]': '"lc-progress-bar lc-progress-bar--" + mode() + " " + colorClass()',
  },
})
export class LcProgressBar {
  readonly mode = input<LcProgressBarMode>('determinate');
  /** 0–100. */
  readonly value = input(0, { transform: (v: unknown) => clamp(numberAttribute(v)) });
  /** 0–100, only for `buffer` mode. */
  readonly buffer = input(0, { transform: (v: unknown) => clamp(numberAttribute(v)) });
  readonly color = input<LcColor>('primary');

  protected readonly determinate = computed(() => this.mode() === 'determinate' || this.mode() === 'buffer');
  protected readonly colorClass = computed(() => lcColorClass(this.color()));
}
