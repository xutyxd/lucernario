import { _IdGenerator } from '@angular/cdk/a11y';
import {
  booleanAttribute,
  computed,
  Directive,
  DoCheck,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { NgControl } from '@angular/forms';
import { injectControlStateTracker, LcErrorStateMatcher } from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD, LcFormFieldControl } from '@xutyxd/lucernario/form-field';

/**
 * Native `<input>` / `<textarea>` styled to sit in a field. Put it inside `<lc-form-field>`.
 *
 *   <input lcInput formControlName="email" type="email" />
 *   <input lcInput mono type="password" />
 */
@Directive({
  selector: 'input[lcInput], textarea[lcInput]',
  exportAs: 'lcInput',
  providers: [{ provide: LcFormFieldControl, useExisting: LcInput }],
  host: {
    class: 'lc-input',
    '[class.lc-input--mono]': 'mono()',
    '[class.lc-input--standalone]': '!inFormField',
    '[id]': 'id()',
    '[attr.aria-invalid]': 'errorState() ? "true" : null',
    '[attr.aria-describedby]': 'describedBy() || null',
    '(focus)': 'focused.set(true)',
    '(blur)': 'focused.set(false)',
    '(input)': 'syncValue()',
  },
})
export class LcInput implements LcFormFieldControl, DoCheck {
  private readonly element = inject<ElementRef<HTMLInputElement | HTMLTextAreaElement>>(ElementRef);
  protected readonly inFormField = !!inject(LC_FORM_FIELD, { optional: true });
  readonly ngControl = inject(NgControl, { self: true, optional: true });
  private readonly tracker = injectControlStateTracker(this.ngControl);

  readonly id = input(inject(_IdGenerator).getId('lc-input-'));
  /** Monospace, tabular digits: secrets, codes, identifiers. */
  readonly mono = input(false, { transform: booleanAttribute });
  /** Overrides when the control shows its error state. */
  readonly errorStateMatcher = input<LcErrorStateMatcher | null>(null);

  readonly focused = signal(false);
  private readonly value = signal('');
  private readonly nativeDisabled = signal(false);
  private readonly nativeRequired = signal(false);
  private readonly describedByIds = signal<string[]>([]);

  readonly empty = computed(() => !this.value());
  readonly errorState = this.tracker.errorState;
  readonly disabled = computed(() => this.nativeDisabled() || this.tracker.disabled());
  readonly required = computed(() => this.nativeRequired() || this.tracker.required());
  readonly labelable = true;
  protected readonly describedBy = computed(() => this.describedByIds().join(' '));

  ngDoCheck(): void {
    this.tracker.matcher = this.errorStateMatcher();
    this.tracker.update();
    const el = this.element.nativeElement;
    this.nativeDisabled.set(el.disabled);
    this.nativeRequired.set(el.required);
    this.syncValue();
  }

  setDescribedByIds(ids: string[]): void {
    this.describedByIds.set(ids);
  }

  onContainerClick(event: MouseEvent): void {
    if (event.target !== this.element.nativeElement && !this.disabled()) this.focus();
  }

  focus(options?: FocusOptions): void {
    this.element.nativeElement.focus(options);
  }

  protected syncValue(): void {
    const el = this.element.nativeElement;
    // Inputs with unparsable content (e.g. half-typed dates) report an empty value but aren't empty.
    const badInput = (el as HTMLInputElement).validity?.badInput;
    this.value.set(el.value || (badInput ? ' ' : ''));
  }
}
