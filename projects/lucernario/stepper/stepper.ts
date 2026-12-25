import {
  CdkStep,
  CdkStepHeader,
  CdkStepLabel,
  CdkStepper,
  CdkStepperNext,
  CdkStepperPrevious,
  StepState,
} from '@angular/cdk/stepper';
import { NgTemplateOutlet } from '@angular/common';
import {
  AfterContentInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  ContentChildren,
  Directive,
  inject,
  input,
  QueryList,
  ViewChildren,
  ViewEncapsulation,
} from '@angular/core';
import { LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

/** Custom label: `<ng-template lcStepLabel>Passkey</ng-template>`. */
@Directive({ selector: '[lcStepLabel]' })
export class LcStepLabel extends CdkStepLabel {}

/** One step. Supports `stepControl`, `optional`, `editable`, `completed`, `hasError` like Material. */
@Component({
  selector: 'lc-step',
  exportAs: 'lcStep',
  template: '<ng-template><ng-content /></ng-template>',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: CdkStep, useExisting: LcStep }],
  host: { hidden: '' },
})
export class LcStep extends CdkStep {
  @ContentChild(LcStepLabel) override stepLabel: LcStepLabel = undefined!;
}

/** Focusable step header, used by the stepper's keyboard handling. */
@Directive({ selector: '[lcStepHeader]', host: { class: 'lc-step-header' } })
export class LcStepHeader extends CdkStepHeader {}

/**
 * Wizard with one segment per step, lit as you advance.
 *
 *   <lc-stepper linear label="New account">
 *     <lc-step [stepControl]="account" label="Account details">…<button lc-button lcStepperNext>Next</button></lc-step>
 *     <lc-step label="Passkey">…</lc-step>
 *   </lc-stepper>
 */
@Component({
  selector: 'lc-stepper',
  exportAs: 'lcStepper',
  imports: [NgTemplateOutlet, LcStepHeader, LcIcon],
  template: `
    <div class="lc-stepper__readout">
      <span class="lc-stepper__position">
        {{ label() ? label() + ' · ' : '' }}{{ intl.stepPosition(selectedIndex, steps.length) }}
      </span>
      <span class="lc-stepper__percent">{{ percent() }}%</span>
    </div>
    <div
      class="lc-stepper__track"
      role="tablist"
      [attr.aria-orientation]="orientation"
      [attr.aria-label]="ariaLabel() || label() || null"
      [style.grid-template-columns]="orientation === 'horizontal' ? 'repeat(' + steps.length + ', minmax(0, 1fr))' : null"
    >
      @for (step of steps; track step) {
        <div
          lcStepHeader
          role="tab"
          [id]="_getStepLabelId($index)"
          [class]="'lc-step-header--' + stepState(step)"
          [class.lc-step-header--selected]="step.isSelected()"
          [tabIndex]="_getFocusIndex() === $index ? 0 : -1"
          [attr.aria-posinset]="$index + 1"
          [attr.aria-setsize]="steps.length"
          [attr.aria-selected]="step.isSelected()"
          [attr.aria-controls]="_getStepContentId($index)"
          [attr.aria-label]="step.ariaLabel || null"
          [attr.aria-labelledby]="!step.ariaLabel && step.ariaLabelledby ? step.ariaLabelledby : null"
          [attr.aria-disabled]="step.isNavigable() ? null : true"
          (click)="step.select()"
          (keydown)="_onKeydown($event)"
        >
          <span class="lc-step-header__segment" aria-hidden="true"></span>
          <span class="lc-step-header__text">
            <span class="lc-step-header__index">
              @switch (stepState(step)) {
                @case ('error') { <lc-icon [size]="14">error</lc-icon> }
                @case ('done') { <lc-icon [size]="14">check</lc-icon> }
                @case ('edit') { <lc-icon [size]="14">check</lc-icon> }
                @default { {{ $index + 1 }} }
              }
            </span>
            <span class="lc-step-header__label">
              @if (step.stepLabel) {
                <ng-container [ngTemplateOutlet]="step.stepLabel.template" />
              } @else {
                {{ step.label }}
              }
              @if (step.optional) {
                <span class="lc-step-header__optional">{{ intl.stepOptional }}</span>
              }
              @if (stepState(step) === 'error' && step.errorMessage) {
                <span class="lc-step-header__error">{{ step.errorMessage }}</span>
              }
            </span>
          </span>
        </div>
      }
    </div>
    @for (step of steps; track step) {
      <div
        class="lc-stepper__content"
        role="tabpanel"
        [id]="_getStepContentId($index)"
        [attr.aria-labelledby]="_getStepLabelId($index)"
        [hidden]="selectedIndex !== $index"
      >
        @if (selectedIndex === $index) {
          <ng-container [ngTemplateOutlet]="step.content" />
        }
      </div>
    }
  `,
  styleUrl: 'stepper.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: CdkStepper, useExisting: LcStepper }],
  host: {
    class: 'lc-stepper',
    '[class.lc-stepper--vertical]': 'orientation === "vertical"',
  },
})
export class LcStepper extends CdkStepper implements AfterContentInit {
  protected readonly intl = inject(LcIntl);

  @ContentChildren(LcStep, { descendants: true }) override _steps: QueryList<LcStep> = undefined!;
  @ViewChildren(LcStepHeader) override _stepHeader: QueryList<CdkStepHeader> = undefined!;
  override readonly steps = new QueryList<LcStep>();

  /** Shown before the step position, e.g. `New account`. */
  readonly label = input('');
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });

  protected percent(): number {
    const total = this.steps.length;
    return total ? Math.round(((this.selectedIndex + 1) / total) * 100) : 0;
  }

  protected stepState(step: CdkStep): StepState {
    return step.indicatorType() as StepState;
  }
}

/** Moves to the next step: `<button lc-button lcStepperNext>Next</button>`. */
@Directive({ selector: 'button[lcStepperNext]' })
export class LcStepperNext extends CdkStepperNext {}

/** Moves to the previous step. */
@Directive({ selector: 'button[lcStepperPrevious]' })
export class LcStepperPrevious extends CdkStepperPrevious {}

export const LC_STEPPER = [
  LcStepper,
  LcStep,
  LcStepLabel,
  LcStepperNext,
  LcStepperPrevious,
] as const;
