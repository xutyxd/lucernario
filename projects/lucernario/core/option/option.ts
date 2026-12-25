import { Highlightable, _IdGenerator } from '@angular/cdk/a11y';
import { ENTER, hasModifierKey, SPACE } from '@angular/cdk/keycodes';
import {
  AfterViewChecked,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  InjectionToken,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';

/** Component that hosts options (select, autocomplete). */
export interface LcOptionParent {
  readonly multiple: boolean;
  /** Called whenever an option changes its selection. */
  optionSelectionChanged?(event: LcOptionSelectionChange): void;
}

export const LC_OPTION_PARENT = new InjectionToken<LcOptionParent>('LC_OPTION_PARENT');

/** Contract of an option group, provided by `LcOptgroup`. */
export interface LcOptgroupLike {
  readonly disabled: () => boolean;
}

export const LC_OPTGROUP = new InjectionToken<LcOptgroupLike>('LC_OPTGROUP');

export class LcOptionSelectionChange<T = unknown> {
  constructor(
    readonly source: LcOption<T>,
    readonly isUserInput = false,
  ) {}
}

/** Single choice inside a select or an autocomplete panel. */
@Component({
  selector: 'lc-option',
  exportAs: 'lcOption',
  template: `
    @if (multiple) {
      <span class="lc-option__check" aria-hidden="true"></span>
    }
    <span class="lc-option__text"><ng-content /></span>
    @if (!multiple && selected()) {
      <span class="lc-option__dot" aria-hidden="true"></span>
    }
  `,
  styleUrl: 'option.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'option',
    class: 'lc-option',
    '[id]': 'id()',
    '[attr.aria-selected]': 'selected()',
    '[attr.aria-disabled]': 'disabled',
    '[class.lc-option--multiple]': 'multiple',
    '[class.lc-option--selected]': 'selected()',
    '[class.lc-option--active]': 'active()',
    '[class.lc-option--disabled]': 'disabled',
    '(click)': 'selectViaInteraction()',
    '(keydown)': 'handleKeydown($event)',
  },
})
export class LcOption<T = unknown> implements Highlightable, AfterViewChecked {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly parent = inject(LC_OPTION_PARENT, { optional: true });
  private readonly group = inject(LC_OPTGROUP, { optional: true });

  readonly value = input<T>(undefined as T);
  readonly id = input(inject(_IdGenerator).getId('lc-option-'));
  readonly disabledInput = input(false, { alias: 'disabled', transform: booleanAttribute });

  /** Emits when the option is selected or deselected. */
  readonly selectionChange = output<LcOptionSelectionChange<T>>();

  readonly selected = signal(false);
  readonly active = signal(false);
  /** Rendered text of the option, kept in sync after every check. */
  readonly label = signal('');

  get multiple(): boolean {
    return !!this.parent?.multiple;
  }

  get disabled(): boolean {
    return this.disabledInput() || !!this.group?.disabled();
  }

  /** Text shown for the option, used by triggers and typeahead. */
  get viewValue(): string {
    return this.label() || this.readLabel();
  }

  getLabel(): string {
    return this.viewValue;
  }

  ngAfterViewChecked(): void {
    const label = this.readLabel();
    if (label !== this.label()) this.label.set(label);
  }

  private readLabel(): string {
    return (this.element.nativeElement.querySelector('.lc-option__text')?.textContent ?? '').trim();
  }

  select(emit = true): void {
    if (!this.selected()) {
      this.selected.set(true);
      if (emit) this.emitChange(false);
    }
  }

  deselect(emit = true): void {
    if (this.selected()) {
      this.selected.set(false);
      if (emit) this.emitChange(false);
    }
  }

  setActiveStyles(): void {
    this.active.set(true);
  }

  setInactiveStyles(): void {
    this.active.set(false);
  }

  focus(): void {
    this.element.nativeElement.focus();
  }

  scrollIntoView(): void {
    this.element.nativeElement.scrollIntoView?.({ block: 'nearest' });
  }

  hostElement(): HTMLElement {
    return this.element.nativeElement;
  }

  /** Selects (or toggles, in multiple mode) the option as if the user picked it. */
  selectViaInteraction(): void {
    if (this.disabled) return;
    this.selected.set(this.multiple ? !this.selected() : true);
    this.emitChange(true);
  }

  private emitChange(isUserInput: boolean): void {
    const event = new LcOptionSelectionChange<T>(this, isUserInput);
    this.selectionChange.emit(event);
    this.parent?.optionSelectionChanged?.(event as LcOptionSelectionChange);
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if ((event.keyCode === ENTER || event.keyCode === SPACE) && !hasModifierKey(event)) {
      this.selectViaInteraction();
      event.preventDefault();
    }
  }
}
