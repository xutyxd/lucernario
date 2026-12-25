import { _IdGenerator } from '@angular/cdk/a11y';
import { BACKSPACE, COMMA, DELETE, ENTER, LEFT_ARROW, RIGHT_ARROW } from '@angular/cdk/keycodes';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass, LcIntl } from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD, LcFormFieldControl } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';

/**
 * Compact pill for tags, filters and entered values.
 *
 *   <lc-chip>FIDO2</lc-chip>
 *   <lc-chip color="secondary" removable (removed)="drop(key)">{{ key.name }}</lc-chip>
 */
@Component({
  selector: 'lc-chip',
  exportAs: 'lcChip',
  imports: [LcIcon],
  template: `
    <ng-content select="lc-icon, [lcChipAvatar]" />
    <span class="lc-chip__label"><ng-content /></span>
    @if (removable()) {
      <button
        type="button"
        class="lc-chip__remove"
        tabindex="-1"
        [disabled]="disabled()"
        [attr.aria-label]="intl.removeChip + ' ' + label()"
        (click)="remove($event)"
      >
        <lc-icon [size]="14">close</lc-icon>
      </button>
    }
  `,
  styleUrl: 'chips.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.role]': 'role',
    '[class]': '"lc-chip " + colorClass()',
    '[class.lc-chip--colored]': '!!color()',
    '[class.lc-chip--disabled]': 'disabled()',
    '[attr.tabindex]': 'removable() && !disabled() ? -1 : null',
    '[attr.aria-disabled]': 'disabled() || null',
    '(keydown)': 'onKeydown($event)',
  },
})
export class LcChip<T = unknown> {
  // Only a set is a list: a grid also holds an input, which a list may not.
  protected readonly role = inject(LcChipSet, { optional: true }) ? 'listitem' : null;
  protected readonly intl = inject(LcIntl);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly value = input<T>(undefined as T);
  readonly color = input<LcColor | null>(null);
  readonly removable = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Emits when the user removes the chip (button, Backspace or Delete). */
  readonly removed = output<LcChip<T>>();

  protected readonly colorClass = computed(() => lcColorClass(this.color()));

  label(): string {
    return this.element.nativeElement.querySelector('.lc-chip__label')?.textContent?.trim() ?? '';
  }

  focus(): void {
    this.element.nativeElement.focus();
  }

  hostElement(): HTMLElement {
    return this.element.nativeElement;
  }

  remove(event?: Event): void {
    event?.stopPropagation();
    if (this.removable() && !this.disabled()) this.removed.emit(this);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.keyCode === BACKSPACE || event.keyCode === DELETE) {
      event.preventDefault();
      this.remove();
    }
  }
}

/** Row of chips. Arrow keys move between removable chips. */
@Component({
  selector: 'lc-chip-set',
  exportAs: 'lcChipSet',
  template: '<ng-content />',
  styleUrl: 'chips.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'list', class: 'lc-chip-set', '(keydown)': 'onKeydown($event)' },
})
export class LcChipSet {
  readonly chips = contentChildren(LcChip, { descendants: true });

  protected onKeydown(event: KeyboardEvent): void {
    const chips = this.chips().filter((chip) => !chip.disabled());
    const index = chips.findIndex((chip) => chip.hostElement() === document.activeElement);
    if (index === -1) return;
    if (event.keyCode === LEFT_ARROW && index > 0) chips[index - 1].focus();
    if (event.keyCode === RIGHT_ARROW && index < chips.length - 1) chips[index + 1].focus();
  }
}

export interface LcChipInputEvent {
  /** Trimmed text that was entered. */
  value: string;
  input: HTMLInputElement;
  /** Empties the input. */
  clear(): void;
}

/**
 * Chips plus a text input, as one form-field control.
 *
 *   <lc-form-field>
 *     <lc-label>Allowed origins</lc-label>
 *     <lc-chip-grid #grid>
 *       @for (o of origins(); track o) { <lc-chip removable (removed)="remove(o)">{{ o }}</lc-chip> }
 *       <input [lcChipInputFor]="grid" (chipTokenEnd)="add($event)" placeholder="Add origin…" />
 *     </lc-chip-grid>
 *   </lc-form-field>
 */
@Component({
  selector: 'lc-chip-grid',
  exportAs: 'lcChipGrid',
  template: '<ng-content />',
  styleUrl: 'chips.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: LcFormFieldControl, useExisting: LcChipGrid }],
  host: {
    role: 'group',
    class: 'lc-chip-set lc-chip-grid',
    '[attr.aria-labelledby]': 'labelledBy',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'onFocusOut($event)',
    '(keydown)': 'onKeydown($event)',
  },
})
export class LcChipGrid extends LcChipSet implements LcFormFieldControl {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly labelledBy = inject(LC_FORM_FIELD, { optional: true })?.labelId ?? null;

  readonly disabledInput = input(false, { alias: 'disabled', transform: booleanAttribute });
  readonly requiredInput = input(false, { alias: 'required', transform: booleanAttribute });
  /** Shows the field in error state, e.g. when a required list is empty. */
  readonly errorStateInput = input(false, { alias: 'errorState', transform: booleanAttribute });

  readonly focused = signal(false);
  readonly chipInput = signal<LcChipInput | null>(null);
  readonly ngControl = null;
  readonly labelable = true;
  readonly id = computed(() => this.chipInput()?.id() ?? '');
  readonly disabled = this.disabledInput;
  readonly required = this.requiredInput;
  readonly errorState = this.errorStateInput;
  readonly empty = computed(() => !this.chips().length && !this.chipInput()?.text());
  readonly describedBy = signal('');

  setDescribedByIds(ids: string[]): void {
    this.describedBy.set(ids.join(' '));
  }

  onContainerClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.lc-chip')) this.chipInput()?.focus();
  }

  protected onFocusOut(event: FocusEvent): void {
    if (!this.element.nativeElement.contains(event.relatedTarget as Node)) this.focused.set(false);
  }

  protected override onKeydown(event: KeyboardEvent): void {
    const chips = this.chips().filter((chip) => !chip.disabled());
    const index = chips.findIndex((chip) => chip.hostElement() === document.activeElement);
    if (index !== -1 && event.keyCode === RIGHT_ARROW && index === chips.length - 1) {
      this.chipInput()?.focus();
      return;
    }
    super.onKeydown(event);
  }

  /** Focuses the last chip, used by the input on Backspace. */
  focusLastChip(): void {
    this.chips()
      .filter((chip) => !chip.disabled())
      .at(-1)
      ?.focus();
  }
}

/** Text input that turns its value into chips on Enter (or other separator keys). */
@Directive({
  selector: 'input[lcChipInputFor]',
  exportAs: 'lcChipInput',
  host: {
    class: 'lc-chip-input lc-input',
    '[id]': 'id()',
    '[disabled]': 'grid().disabled()',
    '[attr.aria-describedby]': 'grid().describedBy() || null',
    '(keydown)': 'onKeydown($event)',
    '(blur)': 'onBlur()',
    '(input)': 'text.set($any($event.target).value)',
  },
})
export class LcChipInput {
  private readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef);

  readonly grid = input.required<LcChipGrid>({ alias: 'lcChipInputFor' });
  readonly id = input(inject(_IdGenerator).getId('lc-chip-input-'));
  /** Key codes that end a token. */
  readonly separatorKeyCodes = input<readonly number[]>([ENTER, COMMA]);
  /** Also ends the token when the input loses focus. */
  readonly addOnBlur = input(false, { transform: booleanAttribute });
  readonly chipTokenEnd = output<LcChipInputEvent>();
  readonly text = signal('');

  constructor() {
    effect(() => this.grid().chipInput.set(this));
  }

  focus(): void {
    this.element.nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const input = this.element.nativeElement;
    if (event.keyCode === BACKSPACE && !input.value) {
      event.preventDefault();
      this.grid().focusLastChip();
    } else if (event.keyCode === LEFT_ARROW && input.selectionStart === 0 && !input.value) {
      this.grid().focusLastChip();
    } else if (this.separatorKeyCodes().includes(event.keyCode)) {
      event.preventDefault();
      this.emitToken();
    }
  }

  protected onBlur(): void {
    if (this.addOnBlur()) this.emitToken();
  }

  private emitToken(): void {
    const input = this.element.nativeElement;
    const value = input.value.trim();
    if (!value) return;
    this.chipTokenEnd.emit({
      value,
      input,
      clear: () => {
        input.value = '';
        this.text.set('');
      },
    });
  }
}

export const LC_CHIPS = [LcChip, LcChipSet, LcChipGrid, LcChipInput] as const;
