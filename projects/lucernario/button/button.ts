import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  ElementRef,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass } from '@xutyxd/lucernario/core';

/**
 * - `soft`: neutral translucent pill, the default.
 * - `filled`: solid color, for the main action of a view.
 * - `tonal`: tinted pill, for secondary actions and destructive ones that are easy to undo.
 * - `outlined`: only a fine line.
 * - `text`: no background, for low-emphasis and inline actions.
 */
export type LcButtonAppearance = 'soft' | 'filled' | 'tonal' | 'outlined' | 'text';
export type LcButtonSize = 'sm' | 'md' | 'lg';

@Directive({
  host: {
    '[class]': 'hostClasses()',
    '[attr.disabled]': 'isAnchor || !disabled() ? null : ""',
    '[attr.aria-disabled]': 'isAnchor && disabled() ? "true" : null',
    '[attr.tabindex]': 'isAnchor && disabled() ? -1 : null',
    '(click)': 'haltDisabledEvents($event)',
  },
})
export abstract class LcButtonBase {
  protected readonly isAnchor =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === 'A';

  abstract readonly appearanceInput: () => LcButtonAppearance | '';
  readonly color = input<LcColor>('primary');
  readonly size = input<LcButtonSize>('md');
  readonly disabled = input(false, { transform: booleanAttribute });

  protected abstract readonly baseClass: string;

  readonly appearance = computed(() => this.appearanceInput() || 'soft');

  protected readonly hostClasses = computed(() =>
    [
      'lc-button',
      this.baseClass,
      `lc-button--${this.appearance()}`,
      `lc-button--${this.size()}`,
      this.appearance() === 'soft' ? 'lc-color-neutral' : lcColorClass(this.color()),
    ].join(' '),
  );

  protected haltDisabledEvents(event: Event): void {
    if (this.isAnchor && this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}

/**
 * Pill button. The attribute value picks the appearance.
 *
 *   <button lc-button>New folder</button>
 *   <button lc-button="filled" color="primary">Upload</button>
 *   <a lc-button="text" href="/recovery">Reset password</a>
 */
@Component({
  selector: 'button[lc-button], a[lc-button]',
  exportAs: 'lcButton',
  template: '<ng-content />',
  styleUrl: 'button.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.lc-button--block]': 'block()',
  },
})
export class LcButton extends LcButtonBase {
  readonly appearanceInput = input<LcButtonAppearance | ''>('', { alias: 'lc-button' });
  /** Stretches to the width of its container. */
  readonly block = input(false, { transform: booleanAttribute });
  protected readonly baseClass = 'lc-button--label';
}

/**
 * Square soft that only holds an icon. Always give it an `aria-label`.
 *
 *   <button lc-icon-button aria-label="Copy link"><lc-icon>content_copy</lc-icon></button>
 */
@Component({
  selector: 'button[lc-icon-button], a[lc-icon-button]',
  exportAs: 'lcIconButton',
  template: '<ng-content />',
  styleUrl: 'button.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LcIconButton extends LcButtonBase {
  readonly appearanceInput = input<LcButtonAppearance | ''>('', { alias: 'lc-icon-button' });
  protected readonly baseClass = 'lc-button--icon';
}

/** Class list of a soft, for components that render as a button without `LcButton`. */
export function lcButtonClasses(options: {
  appearance?: LcButtonAppearance;
  size?: LcButtonSize;
  color?: LcColor;
  icon?: boolean;
}): string {
  const appearance = options.appearance ?? 'soft';
  return [
    'lc-button',
    options.icon ? 'lc-button--icon' : 'lc-button--label',
    `lc-button--${appearance}`,
    `lc-button--${options.size ?? 'md'}`,
    appearance === 'soft' ? 'lc-color-neutral' : lcColorClass(options.color ?? 'primary'),
  ].join(' ');
}

/**
 * Loads the soft styles. Inject `_CdkPrivateStyleLoader` and call `load(_LcButtonStyles)` from
 * components that use `lcButtonClasses()`.
 * @docs-private
 */
@Component({
  template: '',
  styleUrl: 'button.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Without it Angular takes every style loader for the same component, and only loads the first
  host: { 'lc-button-styles': '' },
})
export class _LcButtonStyles {}
