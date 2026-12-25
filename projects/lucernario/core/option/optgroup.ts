import { _IdGenerator } from '@angular/cdk/a11y';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { LC_OPTGROUP } from './option';

/** Groups options under a label. */
@Component({
  selector: 'lc-optgroup',
  exportAs: 'lcOptgroup',
  template: `
    <span class="lc-optgroup__label" [id]="labelId" role="presentation">{{ label() }}</span>
    <ng-content select="lc-option" />
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: LC_OPTGROUP, useExisting: LcOptgroup }],
  host: {
    role: 'group',
    class: 'lc-optgroup',
    '[attr.aria-labelledby]': 'labelId',
    '[attr.aria-disabled]': 'disabled()',
  },
})
export class LcOptgroup {
  readonly label = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  protected readonly labelId = inject(_IdGenerator).getId('lc-optgroup-label-');
}
