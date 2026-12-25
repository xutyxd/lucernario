import { _IdGenerator } from '@angular/cdk/a11y';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  ElementRef,
  forwardRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { LcColor, lcColorClass } from '@xutyxd/lucernario/core';

export class LcRadioChange<T = unknown> {
  constructor(
    readonly source: LcRadioButton<T>,
    readonly value: T,
  ) {}
}

/**
 * Group of radio buttons bound to a single value.
 *
 *   <lc-radio-group formControlName="factor" aria-label="Second factor">
 *     <lc-radio-button value="totp">Authenticator app</lc-radio-button>
 *     <lc-radio-button value="passkey">Passkey</lc-radio-button>
 *   </lc-radio-group>
 */
@Directive({
  selector: 'lc-radio-group',
  exportAs: 'lcRadioGroup',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LcRadioGroup), multi: true },
  ],
  host: {
    role: 'radiogroup',
    class: 'lc-radio-group',
    '[class.lc-radio-group--horizontal]': 'orientation() === "horizontal"',
  },
})
export class LcRadioGroup<T = unknown> implements ControlValueAccessor {
  readonly value = model<T | null>(null);
  readonly name = input(inject(_IdGenerator).getId('lc-radio-group-'));
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly color = input<LcColor>('primary');
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  readonly change = output<LcRadioChange<T>>();

  private readonly cvaDisabled = signal(false);
  readonly isDisabled = computed(() => this.disabled() || this.cvaDisabled());

  private onChange: (value: T | null) => void = () => {};
  onTouched: () => void = () => {};

  select(radio: LcRadioButton<T>): void {
    this.value.set(radio.value());
    this.onChange(radio.value());
    this.change.emit(new LcRadioChange(radio, radio.value()));
  }

  writeValue(value: T | null): void {
    this.value.set(value);
  }
  registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(disabled: boolean): void {
    this.cvaDisabled.set(disabled);
  }
}

/** Radio button. */
@Component({
  selector: 'lc-radio-button',
  exportAs: 'lcRadioButton',
  template: `
    <label class="lc-radio__container" [attr.for]="inputId()">
      <span class="lc-radio__ring">
        <input
          #native
          type="radio"
          class="lc-radio__input"
          [id]="inputId()"
          [name]="group?.name() ?? name()"
          [checked]="checked()"
          [disabled]="isDisabled()"
          [required]="group?.required() ?? false"
          [attr.aria-label]="ariaLabel()"
          [attr.aria-describedby]="ariaDescribedby()"
          (change)="onNativeChange($event)"
          (blur)="group?.onTouched()"
          (click)="$event.stopPropagation()"
        />
        <span class="lc-radio__dot"></span>
      </span>
      <span class="lc-radio__label"><ng-content /></span>
    </label>
  `,
  styleUrl: 'radio.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"lc-radio " + colorClass()',
    '[class.lc-radio--checked]': 'checked()',
    '[class.lc-radio--disabled]': 'isDisabled()',
    '[attr.id]': 'null',
  },
})
export class LcRadioButton<T = unknown> {
  protected readonly group = inject<LcRadioGroup<T>>(LcRadioGroup, { optional: true });
  private readonly native = viewChild.required<ElementRef<HTMLInputElement>>('native');

  readonly id = input(inject(_IdGenerator).getId('lc-radio-'));
  readonly value = input<T>(undefined as T);
  readonly name = input<string | null>(null);
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Standalone radios (without a group) can be checked directly. */
  readonly checkedInput = input(false, { alias: 'checked', transform: booleanAttribute });
  readonly color = input<LcColor | null>(null);
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
  readonly ariaDescribedby = input<string | null>(null, { alias: 'aria-describedby' });
  readonly change = output<LcRadioChange<T>>();

  protected readonly inputId = computed(() => `${this.id()}-input`);
  readonly checked = computed(() =>
    this.group ? this.group.value() === this.value() : this.checkedInput(),
  );
  protected readonly isDisabled = computed(() => this.disabled() || !!this.group?.isDisabled());
  protected readonly colorClass = computed(() =>
    lcColorClass(this.color() ?? this.group?.color() ?? 'primary'),
  );

  focus(options?: FocusOptions): void {
    this.native().nativeElement.focus(options);
  }

  protected onNativeChange(event: Event): void {
    event.stopPropagation();
    this.group?.select(this);
    this.change.emit(new LcRadioChange(this, this.value()));
  }
}

export const LC_RADIO = [LcRadioGroup, LcRadioButton] as const;
