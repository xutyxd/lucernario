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
 * Spinner.
 *
 *   <lc-progress-spinner mode="indeterminate" diameter="24" aria-label="Loading" />
 *   <lc-progress-spinner [value]="40" />
 */
@Component({
  selector: 'lc-progress-spinner, lc-spinner',
  exportAs: 'lcProgressSpinner',
  template: `
    <svg [attr.viewBox]="'0 0 ' + diameter() + ' ' + diameter()" focusable="false" aria-hidden="true">
      <circle class="lc-progress-spinner__track" [attr.cx]="center()" [attr.cy]="center()" [attr.r]="radius()"
        [attr.stroke-width]="stroke()" />
      <circle class="lc-progress-spinner__arc" [attr.cx]="center()" [attr.cy]="center()" [attr.r]="radius()"
        [attr.stroke-width]="stroke()" [attr.stroke-dasharray]="circumference()"
        [attr.stroke-dashoffset]="offset()" />
    </svg>
  `,
  styleUrl: 'progress-spinner.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'progressbar',
    'aria-valuemin': '0',
    'aria-valuemax': '100',
    '[attr.aria-valuenow]': 'mode() === "determinate" ? value() : null',
    '[class]': '"lc-progress-spinner lc-progress-spinner--" + mode() + " " + colorClass()',
    '[style.width.px]': 'diameter()',
    '[style.height.px]': 'diameter()',
  },
})
export class LcProgressSpinner {
  readonly mode = input<'determinate' | 'indeterminate'>('indeterminate');
  readonly value = input(0, { transform: (v: unknown) => Math.max(0, Math.min(100, numberAttribute(v, 0))) });
  readonly diameter = input(40, { transform: (v: unknown) => numberAttribute(v, 40) });
  readonly strokeWidth = input<number, unknown>(0, {
    transform: (v: unknown) => numberAttribute(v, 0),
  });
  readonly color = input<LcColor>('primary');

  protected readonly colorClass = computed(() => lcColorClass(this.color()));
  protected readonly center = computed(() => this.diameter() / 2);
  protected readonly stroke = computed(() => this.strokeWidth() || Math.max(2, this.diameter() / 10));
  protected readonly radius = computed(() => (this.diameter() - this.stroke()) / 2);
  protected readonly circumference = computed(() => 2 * Math.PI * this.radius());
  protected readonly offset = computed(() =>
    this.mode() === 'determinate'
      ? this.circumference() * (1 - this.value() / 100)
      : this.circumference() * 0.7,
  );

}
