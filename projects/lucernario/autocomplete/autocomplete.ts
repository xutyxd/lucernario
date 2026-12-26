import { _IdGenerator, ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import { DOWN_ARROW, ENTER, ESCAPE, TAB, UP_ARROW } from '@angular/cdk/keycodes';
import {
  createFlexibleConnectedPositionStrategy,
  createOverlayRef,
  createRepositionScrollStrategy,
  OverlayRef,
} from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  forwardRef,
  inject,
  Injector,
  input,
  output,
  signal,
  TemplateRef,
  untracked,
  viewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import {
  LC_OPTION_PARENT,
  LcOption,
  LcOptionParent,
  LcOptionSelectionChange,
} from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD } from '@xutyxd/lucernario/form-field';
import { LC_SELECT_POSITIONS } from '@xutyxd/lucernario/select';
import { Subscription } from 'rxjs';

export class LcAutocompleteSelectedEvent<T = unknown> {
  constructor(
    readonly source: LcAutocomplete<T>,
    readonly option: LcOption<T>,
  ) {}
}

/**
 * Suggestion panel for a text input. Filtering is up to you: render the options you want shown.
 *
 *   <input lcInput [lcAutocomplete]="nodes" [formControl]="node" />
 *   <lc-autocomplete #nodes [displayWith]="nodeName">
 *     @for (n of filtered(); track n.id) { <lc-option [value]="n">{{ n.name }}</lc-option> }
 *   </lc-autocomplete>
 */
@Component({
  selector: 'lc-autocomplete',
  exportAs: 'lcAutocomplete',
  template: `
    <ng-template>
      <div
        class="lc-option-panel lc-autocomplete__panel"
        role="listbox"
        [id]="id"
        [class]="panelClass()"
        [class.lc-autocomplete__panel--empty]="!options().length"
        [attr.aria-labelledby]="labelledBy"
      >
        <ng-content />
      </div>
    </ng-template>
  `,
  styles: `.lc-autocomplete__panel--empty { display: none; }`,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: LC_OPTION_PARENT, useExisting: LcAutocomplete }],
})
export class LcAutocomplete<T = unknown> implements LcOptionParent {
  private readonly injector = inject(Injector);
  readonly id = inject(_IdGenerator).getId('lc-autocomplete-');
  readonly labelledBy = inject(LC_FORM_FIELD, { optional: true })?.labelId ?? null;

  /** Turns an option value into the text shown in the input. */
  readonly displayWith = input<((value: T) => string) | null>(null);
  /** Highlights the first option whenever the panel opens or the options change. */
  readonly autoActiveFirstOption = input(false, { transform: booleanAttribute });
  readonly panelClass = input('');
  readonly optionSelected = output<LcAutocompleteSelectedEvent<T>>();
  readonly opened = output<void>();
  readonly closed = output<void>();

  readonly options = contentChildren<LcOption<T>>(LcOption, { descendants: true });
  readonly template = viewChild.required(TemplateRef);
  readonly multiple = false;
  readonly isOpen = signal(false);
  readonly activeId = signal<string | null>(null);

  readonly keyManager = new ActiveDescendantKeyManager<LcOption<T>>(this.options, this.injector)
    .withWrap()
    .withHomeAndEnd()
    .withPageUpDown();

  /** Set by the trigger that owns the panel. */
  onSelect: ((option: LcOption<T>) => void) | null = null;

  constructor() {
    const sub = this.keyManager.change.subscribe(() => {
      this.activeId.set(this.keyManager.activeItem?.id() ?? null);
      this.keyManager.activeItem?.scrollIntoView();
    });
    inject(DestroyRef).onDestroy(() => {
      sub.unsubscribe();
      this.keyManager.destroy();
    });

    effect(() => {
      const options = this.options();
      if (!this.isOpen()) return;
      untracked(() => {
        if (this.autoActiveFirstOption() && options.length) this.keyManager.setFirstItemActive();
        else if (!options.includes(this.keyManager.activeItem!)) this.keyManager.setActiveItem(-1);
      });
    });
  }

  optionSelectionChanged(event: LcOptionSelectionChange): void {
    if (event.isUserInput) this.onSelect?.(event.source as LcOption<T>);
  }

  display(value: T | null): string {
    if (value == null) return '';
    const fn = this.displayWith();
    return fn ? fn(value) : String(value);
  }
}

/** Connects an input to an `lc-autocomplete` panel. */
@Directive({
  selector: 'input[lcAutocomplete], textarea[lcAutocomplete]',
  exportAs: 'lcAutocompleteTrigger',
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => LcAutocompleteTrigger), multi: true },
  ],
  host: {
    role: 'combobox',
    autocomplete: 'off',
    'aria-autocomplete': 'list',
    'aria-haspopup': 'listbox',
    '[attr.aria-expanded]': 'panelVisible()',
    '[attr.aria-controls]': 'panelVisible() ? autocomplete().id : null',
    '[attr.aria-activedescendant]': 'panelVisible() ? autocomplete().activeId() : null',
    '(focus)': 'onFocus()',
    '(blur)': 'onTouched()',
    '(input)': 'onInput($event)',
    '(keydown)': 'onKeydown($event)',
    '(click)': 'open()',
    '(mousedown)': 'onMousedown()',
  },
})
export class LcAutocompleteTrigger<T = unknown> implements ControlValueAccessor {
  private readonly element = inject<ElementRef<HTMLInputElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly formField = inject(LC_FORM_FIELD, { optional: true });

  readonly autocomplete = input.required<LcAutocomplete<T>>({ alias: 'lcAutocomplete' });
  readonly autocompleteDisabled = input(false, {
    alias: 'lcAutocompleteDisabled',
    transform: booleanAttribute,
  });

  readonly panelVisible = computed(
    () => this.autocomplete().isOpen() && this.autocomplete().options().length > 0,
  );

  private overlayRef: OverlayRef | null = null;
  private portal: TemplatePortal | null = null;
  private outsideSub = Subscription.EMPTY;
  private onChange: (value: T | string | null) => void = () => {};
  protected onTouched: () => void = () => {};
  private disabled = false;
  /** The next focus must not open the panel: it returns after a selection, or a click is about to open it. */
  protected skipFocusOpen = false;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.outsideSub.unsubscribe();
      this.overlayRef?.dispose();
    });
  }

  open(): void {
    const autocomplete = this.autocomplete();
    if (this.disabled || this.autocompleteDisabled() || autocomplete.isOpen()) return;
    const overlay = this.overlayRef ?? this.createOverlay();
    this.portal ??= new TemplatePortal(autocomplete.template(), this.viewContainerRef);
    overlay.attach(this.portal);
    overlay.updateSize({ width: this.origin().nativeElement.getBoundingClientRect().width });
    autocomplete.onSelect = (option) => this.select(option);
    autocomplete.isOpen.set(true);
    autocomplete.opened.emit();
    this.outsideSub = overlay.outsidePointerEvents().subscribe((event) => {
      const target = event.target as Node;
      if (!this.element.nativeElement.contains(target) && !this.origin().nativeElement.contains(target)) {
        this.close();
      }
    });
  }

  close(): void {
    const autocomplete = this.autocomplete();
    if (!autocomplete.isOpen()) return;
    this.outsideSub.unsubscribe();
    this.overlayRef?.detach();
    autocomplete.isOpen.set(false);
    autocomplete.keyManager.setActiveItem(-1);
    autocomplete.closed.emit();
  }

  writeValue(value: T | null): void {
    this.element.nativeElement.value = this.autocomplete().display(value);
  }
  registerOnChange(fn: (value: T | string | null) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
    this.element.nativeElement.disabled = disabled;
  }

  /**
   * With the mouse, the click opens the panel: opened by the focus, it could take the end of the same click.
   *
   * This can not be an expression of the template: Angular prevents the event when it is `false`, and the input would
   * get no focus.
   */
  protected onMousedown(): void {
    this.skipFocusOpen = document.activeElement !== this.element.nativeElement;
  }

  protected onFocus(): void {
    if (this.skipFocusOpen) this.skipFocusOpen = false;
    else this.open();
  }

  protected onInput(event: Event): void {
    // Typed text is the value until an option is picked, as with a plain input.
    this.onChange((event.target as HTMLInputElement).value);
    this.open();
  }

  protected onKeydown(keyboardEvent: Event): void {
    const event = keyboardEvent as KeyboardEvent;
    const autocomplete = this.autocomplete();
    const { keyCode } = event;
    if (keyCode === ESCAPE && autocomplete.isOpen()) {
      event.preventDefault();
      this.close();
    } else if (keyCode === ENTER && this.panelVisible() && autocomplete.keyManager.activeItem) {
      event.preventDefault();
      autocomplete.keyManager.activeItem.selectViaInteraction();
    } else if (keyCode === TAB) {
      this.close();
    } else if (keyCode === DOWN_ARROW || keyCode === UP_ARROW) {
      event.preventDefault();
      this.open();
      autocomplete.keyManager.onKeydown(event);
    }
  }

  private select(option: LcOption<T>): void {
    const autocomplete = this.autocomplete();
    autocomplete.options().forEach((o) => o !== option && o.deselect(false));
    const value = option.value();
    this.element.nativeElement.value = autocomplete.display(value);
    this.onChange(value);
    autocomplete.optionSelected.emit(new LcAutocompleteSelectedEvent(autocomplete, option));
    this.close();
    if (document.activeElement !== this.element.nativeElement) {
      this.skipFocusOpen = true;
      this.element.nativeElement.focus();
    }
  }

  private origin(): ElementRef<HTMLElement> {
    return this.formField?.connectionElement() ?? this.element;
  }

  private createOverlay(): OverlayRef {
    this.overlayRef = createOverlayRef(this.injector, {
      positionStrategy: createFlexibleConnectedPositionStrategy(this.injector, this.origin())
        .withPositions(LC_SELECT_POSITIONS)
        .withFlexibleDimensions(false)
        .withPush(false),
      scrollStrategy: createRepositionScrollStrategy(this.injector),
      panelClass: 'lc-autocomplete-overlay',
    });
    return this.overlayRef;
  }
}

export const LC_AUTOCOMPLETE = [LcAutocomplete, LcAutocompleteTrigger] as const;
