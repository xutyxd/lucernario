import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  numberAttribute,
  ViewEncapsulation,
} from '@angular/core';

/**
 * Material Symbols Rounded glyph, by ligature name.
 *
 *   <lc-icon>content_copy</lc-icon>
 *   <lc-icon fill size="16" aria-label="Verified">verified</lc-icon>
 */
@Component({
  selector: 'lc-icon',
  exportAs: 'lcIcon',
  template: '<ng-content />',
  styleUrl: 'icon.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-icon',
    translate: 'no',
    '[attr.aria-hidden]': 'ariaLabel() ? null : "true"',
    '[attr.role]': 'ariaLabel() ? "img" : null',
    '[attr.aria-label]': 'ariaLabel()',
    '[style.font-size.px]': 'size()',
    '[style.font-variation-settings]': 'variation()',
  },
})
export class LcIcon {
  /** Filled glyph variant. */
  readonly fill = input(false, { transform: booleanAttribute });
  /** Stroke weight, 200–500. */
  readonly weight = input(300, { transform: numberAttribute });
  /** Size in px. Defaults to the surrounding context (20px standalone). */
  readonly size = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null || v === '' ? undefined : numberAttribute(v)),
  });
  /** Accessible label. Without it the icon is decorative and hidden from assistive tech. */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });

  protected readonly variation = computed(
    () => `'FILL' ${this.fill() ? 1 : 0}, 'wght' ${this.weight()}, 'GRAD' 0, 'opsz' 24`,
  );
}
