import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { _LcButtonStyles, LcButtonAppearance, lcButtonClasses } from '@xutyxd/lucernario/button';
import { LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

/**
 * Button that reveals or hides a password input.
 *
 *   <input lcInput mono type="password" #secret />
 *   <button lcPasswordToggle lcFieldAction [for]="secret"></button>
 */
@Component({
  selector: 'button[lcPasswordToggle]',
  exportAs: 'lcPasswordToggle',
  imports: [LcIcon],
  template: `<lc-icon>{{ visible() ? 'visibility_off' : 'visibility' }}</lc-icon>`,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    type: 'button',
    '[class]': 'classes()',
    '[attr.aria-label]': 'visible() ? intl.hidePassword : intl.showPassword',
    '[attr.aria-pressed]': 'visible()',
    '[attr.aria-controls]': 'for().id || null',
    '(click)': 'toggle()',
  },
})
export class LcPasswordToggle {
  protected readonly intl = inject(LcIntl);

  /** The password input to control. */
  readonly for = input.required<HTMLInputElement>();
  readonly appearance = input<LcButtonAppearance>('soft');
  readonly visible = signal(false);

  protected readonly classes = computed(() =>
    lcButtonClasses({ appearance: this.appearance(), icon: true }),
  );

  constructor() {
    inject(_CdkPrivateStyleLoader).load(_LcButtonStyles);
  }

  toggle(): void {
    const visible = !this.visible();
    this.visible.set(visible);
    this.for().type = visible ? 'text' : 'password';
  }
}
