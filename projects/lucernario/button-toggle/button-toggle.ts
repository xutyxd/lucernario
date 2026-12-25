import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export class LcButtonToggleChange<T = unknown> {
  constructor(
    readonly source: LcButtonToggle<T>,
    readonly value: T | T[] | null,
  ) {}
}

/**
 * Segmented row of buttons, single or multiple selection.
 *
 *   <lc-button-toggle-group [(value)]="range" aria-label="Range">
 *     <lc-button-toggle value="24h">24H</lc-button-toggle>
 *     <lc-button-toggle value="7d">7D</lc-button-toggle>
 *   </lc-button-toggle-group>
 */
@Component({
  selector: 'lc-button-toggle-group',
  exportAs: 'lcButtonToggleGroup',
  template: '<ng-content />',
  styleUrl: 'button-toggle.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LcButtonToggleGroup), multi: true },
  ],
  host: {
    role: 'group',
    class: 'lc-button-toggle-group',
    '[class.lc-button-toggle-group--vertical]': 'vertical()',
    '[attr.aria-disabled]': 'isDisabled()',
  },
})
export class LcButtonToggleGroup<T = unknown> implements ControlValueAccessor {
  /** Selected value; an array in `multiple` mode. */
  readonly value = model<T | T[] | null>(null);
  readonly multiple = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly change = output<LcButtonToggleChange<T>>();

  private readonly cvaDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());
  private onChange: (value: T | T[] | null) => void = () => {};
  onTouched: () => void = () => {};

  isSelected(value: T): boolean {
    const current = this.value();
    return this.multiple() ? Array.isArray(current) && current.includes(value) : current === value;
  }

  toggle(toggle: LcButtonToggle<T>): void {
    const value = toggle.value();
    let next: T | T[] | null;
    if (this.multiple()) {
      const current = Array.isArray(this.value()) ? (this.value() as T[]) : [];
      next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    } else {
      next = value;
    }
    this.value.set(next);
    this.onChange(next);
    this.change.emit(new LcButtonToggleChange(toggle, next));
  }

  writeValue(value: T | T[] | null): void {
    this.value.set(value);
  }
  registerOnChange(fn: (value: T | T[] | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(disabled: boolean): void {
    this.cvaDisabled.set(disabled);
  }
}

/** One soft of a `lc-button-toggle-group`. */
@Component({
  selector: 'lc-button-toggle',
  exportAs: 'lcButtonToggle',
  template: `
    <button
      type="button"
      class="lc-button-toggle__button"
      [disabled]="isDisabled()"
      [attr.aria-pressed]="selected()"
      [attr.aria-label]="ariaLabel()"
      (click)="group.toggle(this)"
      (blur)="group.onTouched()"
    >
      <ng-content />
    </button>
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-button-toggle',
    '[class.lc-button-toggle--selected]': 'selected()',
  },
})
export class LcButtonToggle<T = unknown> {
  protected readonly group = inject<LcButtonToggleGroup<T>>(LcButtonToggleGroup);
  readonly value = input<T>(undefined as T);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });

  readonly selected = computed(() => this.group.isSelected(this.value()));
  protected readonly isDisabled = computed(() => this.disabled() || this.group.isDisabled());
}

export const LC_BUTTON_TOGGLE = [LcButtonToggleGroup, LcButtonToggle] as const;
