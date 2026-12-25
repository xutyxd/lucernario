import { _IdGenerator } from '@angular/cdk/a11y';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { LcIntl } from '@xutyxd/lucernario/core';
import { LC_FORM_FIELD, LcFormFieldControl, LcFormFieldRef } from './form-field-control';

/** Label of a field. */
@Directive({ selector: 'lc-label', host: { class: 'lc-label' } })
export class LcLabel {}

/** Helper text under the field. */
@Directive({
  selector: 'lc-hint',
  host: {
    class: 'lc-hint',
    '[id]': 'id()',
    '[class.lc-hint--end]': 'align() === "end"',
  },
})
export class LcHint {
  readonly id = input(inject(_IdGenerator).getId('lc-hint-'));
  readonly align = input<'start' | 'end'>('start');
}

/** Error message, shown instead of the hints while the control is in error state. */
@Directive({
  selector: 'lc-error',
  host: { class: 'lc-error', '[id]': 'id()', 'aria-atomic': 'true' },
})
export class LcError {
  readonly id = input(inject(_IdGenerator).getId('lc-error-'));
}

/**
 * Labelled field with hints and errors around a control (`lcInput`, select, chips, OTP…).
 *
 *   <lc-form-field>
 *     <lc-label>Email</lc-label>
 *     <a lcLabelAside href="/recovery">Reset password</a>
 *     <lc-icon lcPrefix>mail</lc-icon>
 *     <input lcInput type="email" formControlName="email" />
 *     <button lcFieldAction lcPasswordToggle [for]="pwd"></button>
 *     <lc-hint>We never share it.</lc-hint>
 *     <lc-error>Enter a valid email.</lc-error>
 *   </lc-form-field>
 *
 * Slots: `lcPrefix` / `lcSuffix` sit inside the field, `lcFieldAction` buttons sit next to it,
 * `lcLabelAside` sits on the label row.
 */
@Component({
  selector: 'lc-form-field',
  exportAs: 'lcFormField',
  template: `
    <div class="lc-form-field__header" [hidden]="!label()">
      @if (control().labelable) {
        <label class="lc-form-field__label" [id]="labelId" [attr.for]="control().id()">
          <ng-container *ngTemplateOutlet="labelContent" />
        </label>
      } @else {
        <span class="lc-form-field__label" [id]="labelId" (click)="focusControl($event)">
          <ng-container *ngTemplateOutlet="labelContent" />
        </span>
      }
      <ng-content select="[lcLabelAside]" />
    </div>
    <ng-template #labelContent>
      <ng-content select="lc-label" />
      @if (control().required() && !hideRequiredMarker()) {
        <span class="lc-form-field__required" aria-hidden="true">*</span>
      }
    </ng-template>
    <div class="lc-form-field__row">
      <div class="lc-form-field__box" #box (click)="control().onContainerClick($event)">
        <ng-content select="[lcPrefix]" />
        <div class="lc-form-field__infix"><ng-content /></div>
        <ng-content select="[lcSuffix]" />
      </div>
      <ng-content select="[lcFieldAction]" />
    </div>
    <div class="lc-form-field__subscript" [hidden]="!hasSubscript()">
      <div class="lc-form-field__errors" [hidden]="!control().errorState()">
        <ng-content select="lc-error" />
      </div>
      <div class="lc-form-field__hints" [hidden]="control().errorState()">
        <ng-content select="lc-hint" />
      </div>
    </div>
  `,
  imports: [NgTemplateOutlet],
  styleUrl: 'form-field.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: LC_FORM_FIELD, useExisting: LcFormField }],
  host: {
    class: 'lc-form-field',
    '[class.lc-form-field--focused]': 'control().focused()',
    '[class.lc-form-field--invalid]': 'control().errorState()',
    '[class.lc-form-field--disabled]': 'control().disabled()',
    '[class.lc-form-field--bare]': 'control().bare',
  },
})
export class LcFormField implements LcFormFieldRef {
  protected readonly intl = inject(LcIntl);
  readonly labelId = inject(_IdGenerator).getId('lc-label-');

  /** Hides the `*` added to required fields. */
  readonly hideRequiredMarker = input(false);

  protected readonly control = contentChild.required(LcFormFieldControl);
  protected readonly label = contentChild(LcLabel);
  private readonly hints = contentChildren(LcHint, { descendants: true });
  private readonly errors = contentChildren(LcError, { descendants: true });
  private readonly box = viewChild.required<ElementRef<HTMLElement>>('box');

  protected readonly hasSubscript = computed(() => this.hints().length + this.errors().length > 0);

  constructor() {
    effect(() => {
      const source = this.control().errorState() ? this.errors() : this.hints();
      this.control().setDescribedByIds(source.map((item) => item.id()));
    });
  }

  connectionElement(): ElementRef<HTMLElement> {
    return this.box();
  }

  protected focusControl(event: MouseEvent): void {
    this.control().onContainerClick(event);
  }
}
