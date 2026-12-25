import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  numberAttribute,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass } from '@xutyxd/lucernario/core';

/**
 * Segmented meter: used quota, password strength, steps of a flow.
 *
 *   <lc-meter label="Used space" valueText="66%" [segments]="12" [value]="8" />
 *   <lc-meter appearance="inset" label="Password" valueText="Strong" [segments]="4" [value]="3"
 *             color="success" hint="12 characters or more, mixed case." />
 */
@Component({
  selector: 'lc-meter',
  exportAs: 'lcMeter',
  template: `
    @if (label() || valueText()) {
      <div class="lc-meter__header">
        <span class="lc-meter__label">{{ label() }}</span>
        <span class="lc-meter__value">{{ valueText() }}</span>
      </div>
    }
    <div class="lc-meter__track" [style.grid-template-columns]="'repeat(' + segments() + ', 1fr)'">
      @for (lit of cells(); track $index) {
        <span class="lc-meter__segment" [class.lc-meter__segment--lit]="lit"></span>
      }
    </div>
    @if (hint()) {
      <span class="lc-meter__hint">{{ hint() }}</span>
    }
  `,
  styleUrl: 'meter.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'meter',
    'aria-valuemin': '0',
    '[attr.aria-valuemax]': 'segments()',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-valuetext]': 'valueText() || null',
    '[attr.aria-label]': 'label() || null',
    '[class]': '"lc-meter lc-meter--" + appearance() + " " + colorClass()',
  },
})
export class LcMeter {
  readonly segments = input(3, { transform: (v: unknown) => Math.max(1, numberAttribute(v, 3)) });
  /** Number of lit segments. */
  readonly value = input(0, { transform: (v: unknown) => numberAttribute(v, 0) });
  readonly label = input('');
  /** Readout shown on the right of the label, e.g. `66%` or `Strong`. */
  readonly valueText = input('');
  readonly hint = input('');
  readonly color = input<LcColor>('primary');
  /** `plain` sits directly on a surface; `inset` draws its own hollow. */
  readonly appearance = input<'plain' | 'inset'>('plain');

  protected readonly colorClass = computed(() => lcColorClass(this.color()));
  protected readonly cells = computed(() =>
    Array.from({ length: this.segments() }, (_, i) => i < Math.round(this.value())),
  );
}
