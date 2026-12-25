import { _IdGenerator, ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import { A, DOWN_ARROW, ENTER, ESCAPE, hasModifierKey, SPACE, TAB, UP_ARROW } from '@angular/cdk/keycodes';
import { CdkConnectedOverlay, ConnectedPosition } from '@angular/cdk/overlay';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  DestroyRef,
  Directive,
  DoCheck,
  effect,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  output,
  signal,
  untracked,
  ViewEncapsulation,
} from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import {
  injectControlStateTracker,
  LC_OPTION_PARENT,
  LcErrorStateMatcher,
  LcOption,
  LcOptionParent,
  LcOptionSelectionChange,
} from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD, LcFormFieldControl } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';

export class LcSelectChange<T = unknown> {
  constructor(
    readonly source: LcSelect<T>,
    readonly value: T | T[] | null,
  ) {}
}

/** Custom content for the closed select, instead of the selected option's text. */
@Directive({ selector: 'lc-select-trigger' })
export class LcSelectTrigger {}

export const LC_SELECT_POSITIONS: ConnectedPosition[] = [
  { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top', offsetY: 4 },
  { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom', offsetY: -4 },
];

/**
 * Dropdown select, keyboard and screen-reader complete.
 *
 *   <lc-form-field>
 *     <lc-label>Region</lc-label>
 *     <lc-select formControlName="region" placeholder="Choose a node">
 *       <lc-option value="tyo">Tokyo</lc-option>
 *       <lc-option value="osa">Osaka</lc-option>
 *     </lc-select>
 *   </lc-form-field>
 */
@Component({
  selector: 'lc-select',
  exportAs: 'lcSelect',
  imports: [CdkConnectedOverlay, LcIcon],
  template: `
    <span class="lc-select__value" [id]="valueId">
      @if (empty()) {
        <span class="lc-select__placeholder">{{ placeholder() || '\u00a0' }}</span>
      } @else if (customTrigger()) {
        <ng-content select="lc-select-trigger" />
      } @else {
        <span class="lc-select__text">{{ triggerValue() }}</span>
      }
    </span>
    <lc-icon class="lc-select__arrow" [size]="18">expand_more</lc-icon>

    <ng-template
      cdkConnectedOverlay
      [cdkConnectedOverlayOrigin]="origin()"
      [cdkConnectedOverlayOpen]="panelOpen()"
      [cdkConnectedOverlayPositions]="positions"
      [cdkConnectedOverlayMatchWidth]="true"
      [cdkConnectedOverlayPanelClass]="['lc-select-overlay', panelClass()]"
      (overlayOutsideClick)="onOutsideClick($event)"
      (detach)="close()"
      (attach)="onAttached()"
    >
      <div
        class="lc-option-panel lc-select__panel"
        role="listbox"
        tabindex="-1"
        [id]="panelId"
        [attr.aria-multiselectable]="multiple"
        [attr.aria-labelledby]="formField?.labelId ?? null"
        (keydown)="handleKeydown($event)"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
  styleUrl: 'select.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: LcFormFieldControl, useExisting: LcSelect },
    { provide: LC_OPTION_PARENT, useExisting: LcSelect },
  ],
  host: {
    role: 'combobox',
    class: 'lc-select',
    'aria-haspopup': 'listbox',
    '[id]': 'id()',
    '[attr.tabindex]': 'disabled() ? -1 : tabIndex()',
    '[attr.aria-expanded]': 'panelOpen()',
    '[attr.aria-controls]': 'panelOpen() ? panelId : null',
    '[attr.aria-activedescendant]': 'activeOptionId()',
    '[attr.aria-labelledby]': 'labelledBy()',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-describedby]': 'describedBy() || null',
    '[attr.aria-required]': 'required()',
    '[attr.aria-disabled]': 'disabled()',
    '[attr.aria-invalid]': 'errorState() || null',
    '[class.lc-select--open]': 'panelOpen()',
    '[class.lc-select--disabled]': 'disabled()',
    '[class.lc-select--standalone]': '!formField',
    '(keydown)': 'handleKeydown($event)',
    '(click)': 'toggle()',
    '(focus)': 'focused.set(true)',
    '(blur)': 'onBlur()',
  },
})
export class LcSelect<T = unknown>
  implements LcFormFieldControl, LcOptionParent, ControlValueAccessor, DoCheck
{
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  protected readonly formField = inject(LC_FORM_FIELD, { optional: true });
  readonly ngControl = inject(NgControl, { self: true, optional: true });
  private readonly tracker = injectControlStateTracker(this.ngControl);
  private readonly ids = inject(_IdGenerator);

  readonly id = input(this.ids.getId('lc-select-'));
  /** Selected value; an array in `multiple` mode. */
  readonly value = model<T | T[] | null>(null);
  readonly placeholder = input('');
  readonly multipleInput = input(false, { alias: 'multiple', transform: booleanAttribute });
  readonly disabledInput = input(false, { alias: 'disabled', transform: booleanAttribute });
  readonly requiredInput = input(false, { alias: 'required', transform: booleanAttribute });
  readonly tabIndex = input(0);
  readonly panelClass = input('');
  /** Label ids, for a select outside a form field. */
  readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
  /** Compares option values with the selected value. */
  readonly compareWith = input<(a: T, b: T) => boolean>((a, b) => a === b);
  readonly errorStateMatcher = input<LcErrorStateMatcher | null>(null);

  readonly selectionChange = output<LcSelectChange<T>>();
  readonly openedChange = output<boolean>();

  readonly options = contentChildren<LcOption<T>>(LcOption, { descendants: true });
  protected readonly customTrigger = contentChild(LcSelectTrigger);

  readonly panelOpen = signal(false);
  readonly focused = signal(false);
  private readonly cvaDisabled = signal(false);
  private readonly describedByIds = signal<string[]>([]);
  private readonly activeId = signal<string | null>(null);

  readonly errorState = this.tracker.errorState;
  readonly disabled = computed(() => this.disabledInput() || this.cvaDisabled() || this.tracker.disabled());
  readonly required = computed(() => this.requiredInput() || this.tracker.required());
  readonly labelable = false;
  readonly selected = computed(() => this.options().filter((option) => option.selected()));
  readonly empty = computed(() => this.selected().length === 0);
  protected readonly triggerValue = computed(() =>
    this.selected()
      .map((option) => option.label())
      .join(', '),
  );

  protected readonly valueId = this.ids.getId('lc-select-value-');
  protected readonly panelId = this.ids.getId('lc-select-panel-');
  protected readonly positions = LC_SELECT_POSITIONS;
  protected readonly origin = computed(() => this.formField?.connectionElement() ?? this.element);
  protected readonly describedBy = computed(() => this.describedByIds().join(' '));
  protected readonly labelledBy = computed(() =>
    this.ariaLabel() ? null : [this.formField?.labelId ?? this.ariaLabelledby(), this.valueId].filter(Boolean).join(' '),
  );
  protected readonly activeOptionId = computed(() => (this.panelOpen() ? this.activeId() : null));

  private readonly keyManager = new ActiveDescendantKeyManager<LcOption<T>>(this.options, this.injector)
    .withTypeAhead(200)
    .withVerticalOrientation()
    .withHomeAndEnd()
    .withPageUpDown()
    .withAllowedModifierKeys(['shiftKey']);

  private onChange: (value: T | T[] | null) => void = () => {};
  private onTouched: () => void = () => {};

  get multiple(): boolean {
    return this.multipleInput();
  }

  constructor() {
    if (this.ngControl) this.ngControl.valueAccessor = this;

    // Reflect the model value onto the options.
    // Option values are tracked too: options inside @for get their inputs after the query updates.
    effect(() => {
      const value = this.value();
      const values = this.multiple ? (Array.isArray(value) ? value : []) : value == null ? [] : [value];
      const compare = this.compareWith();
      const states = this.options().map((option) => {
        const optionValue = option.value();
        return [option, values.some((v) => this.compare(compare, optionValue, v as T))] as const;
      });
      untracked(() => states.forEach(([option, selected]) => (selected ? option.select(false) : option.deselect(false))));
    });

    const sub = this.keyManager.change.subscribe(() => {
      const active = this.keyManager.activeItem;
      this.activeId.set(active?.id() ?? null);
      if (this.panelOpen()) {
        active?.scrollIntoView();
      } else if (!this.multiple && active && !active.selected()) {
        // Closed single select: arrows and typeahead change the value directly.
        active.selectViaInteraction();
      }
    });
    inject(DestroyRef).onDestroy(() => {
      sub.unsubscribe();
      this.keyManager.destroy();
    });
  }

  ngDoCheck(): void {
    this.tracker.matcher = this.errorStateMatcher();
    this.tracker.update();
  }

  open(): void {
    if (this.disabled() || this.panelOpen() || !this.options().length) return;
    this.panelOpen.set(true);
    this.openedChange.emit(true);
    const first = this.selected()[0];
    if (first) this.keyManager.setActiveItem(first);
    else this.keyManager.setFirstItemActive();
  }

  close(): void {
    if (!this.panelOpen()) return;
    this.panelOpen.set(false);
    this.openedChange.emit(false);
    this.onTouched();
  }

  toggle(): void {
    if (this.panelOpen()) this.close();
    else this.open();
  }

  focus(options?: FocusOptions): void {
    this.element.nativeElement.focus(options);
  }

  optionSelectionChanged(event: LcOptionSelectionChange): void {
    if (!event.isUserInput) return;
    const option = event.source as LcOption<T>;
    let next: T | T[] | null;
    if (this.multiple) {
      next = this.options()
        .filter((o) => o.selected())
        .map((o) => o.value());
      this.keyManager.setActiveItem(option);
    } else {
      this.options().forEach((o) => o !== option && o.deselect(false));
      next = option.value();
      this.close();
      this.focus();
    }
    const changed = this.multiple || !this.compare(this.compareWith(), this.value() as T, next as T);
    this.value.set(next);
    if (changed) {
      this.onChange(next);
      this.selectionChange.emit(new LcSelectChange(this, next));
    }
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

  setDescribedByIds(ids: string[]): void {
    this.describedByIds.set(ids);
  }

  onContainerClick(event: MouseEvent): void {
    if (this.element.nativeElement.contains(event.target as Node)) return;
    this.focus();
    this.open();
  }

  protected handleKeydown(event: KeyboardEvent): void {
    if (this.disabled()) return;
    if (this.panelOpen()) this.handleOpenKeydown(event);
    else this.handleClosedKeydown(event);
  }

  protected onAttached(): void {
    this.keyManager.activeItem?.scrollIntoView();
  }

  protected onOutsideClick(event: MouseEvent): void {
    // Clicks on the trigger toggle the panel themselves.
    if (!this.element.nativeElement.contains(event.target as Node)) this.close();
  }

  protected onBlur(): void {
    this.focused.set(false);
    if (!this.panelOpen()) this.onTouched();
  }

  private handleClosedKeydown(event: KeyboardEvent): void {
    const { keyCode } = event;
    const arrow = keyCode === DOWN_ARROW || keyCode === UP_ARROW;
    if (((keyCode === ENTER || keyCode === SPACE) && !hasModifierKey(event)) || (event.altKey && arrow)) {
      event.preventDefault();
      this.open();
    } else if (this.multiple && arrow) {
      event.preventDefault();
      this.open();
    } else if (keyCode !== TAB) {
      // Move from the selected option, which may have been set by the model rather than the keyboard.
      const selected = this.selected()[0];
      if (selected && this.keyManager.activeItem !== selected) this.keyManager.updateActiveItem(selected);
      this.keyManager.onKeydown(event);
    }
  }

  private handleOpenKeydown(event: KeyboardEvent): void {
    const { keyCode } = event;
    const active = this.keyManager.activeItem;
    if (keyCode === ESCAPE || keyCode === TAB || (event.altKey && keyCode === UP_ARROW)) {
      if (keyCode !== TAB) event.preventDefault();
      this.close();
    } else if ((keyCode === ENTER || keyCode === SPACE) && active && !this.keyManager.isTyping()) {
      event.preventDefault();
      active.selectViaInteraction();
    } else if (this.multiple && keyCode === A && event.ctrlKey) {
      event.preventDefault();
      const select = this.options().some((o) => !o.disabled && !o.selected());
      this.options().forEach((o) => {
        if (!o.disabled && o.selected() !== select) o.selectViaInteraction();
      });
    } else {
      this.keyManager.onKeydown(event);
    }
  }

  private compare(compareWith: (a: T, b: T) => boolean, a: T, b: T): boolean {
    try {
      return compareWith(a, b);
    } catch {
      return false;
    }
  }
}
