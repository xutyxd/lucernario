import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass, LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

const DEFAULT_ICONS: Record<LcColor, string> = {
  primary: 'info',
  secondary: 'info',
  tertiary: 'warning',
  success: 'check_circle',
  error: 'error',
  neutral: 'info',
};

/**
 * Inline banner that states the issue and the next action.
 *
 *   <lc-alert color="error" heading="ERR-401 // Credential mismatch" dismissible>
 *     That password does not match this email. Try again or reset it.
 *   </lc-alert>
 */
@Component({
  selector: 'lc-alert',
  exportAs: 'lcAlert',
  imports: [LcIcon],
  template: `
    @if (iconName()) {
      <lc-icon class="lc-alert__icon" [size]="18">{{ iconName() }}</lc-icon>
    }
    <div class="lc-alert__body">
      @if (heading()) {
        <span class="lc-alert__heading">{{ heading() }}</span>
      }
      <div class="lc-alert__text"><ng-content /></div>
    </div>
    <ng-content select="[lcAlertAction]" />
    @if (dismissible()) {
      <button type="button" class="lc-alert__close" [attr.aria-label]="intl.dismiss" (click)="dismiss()">
        <lc-icon [size]="18">close</lc-icon>
      </button>
    }
  `,
  styleUrl: 'alert.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"lc-alert " + colorClass()',
    '[attr.role]': 'color() === "error" || color() === "tertiary" ? "alert" : "status"',
    '[hidden]': 'dismissed()',
  },
})
export class LcAlert {
  protected readonly intl = inject(LcIntl);

  readonly color = input<LcColor>('secondary');
  /** Heading, e.g. `Not enough space`. */
  readonly heading = input('');
  /** Material Symbols name. Defaults to one per color; pass `''` to hide it. */
  readonly icon = input<string | null>(null);
  readonly dismissible = input(false, { transform: booleanAttribute });
  readonly dismissed = signal(false);
  readonly closed = output<void>();

  protected readonly colorClass = computed(() => lcColorClass(this.color()));
  protected readonly iconName = computed(() => this.icon() ?? DEFAULT_ICONS[this.color()]);

  dismiss(): void {
    this.dismissed.set(true);
    this.closed.emit();
  }

  /** Shows the alert again after it was dismissed. */
  show(): void {
    this.dismissed.set(false);
  }
}
