import { _IdGenerator } from '@angular/cdk/a11y';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  ElementRef,
  inject,
  input,
  output,
  ViewEncapsulation,
} from '@angular/core';
import { LcHue, lcHueClass, LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

export type LcTagSize = 'sm' | 'md';

/**
 * Tag with its own light. As a `<button>` it filters: `selected` turns the light up.
 *
 *   <lc-tag hue="sky">photo</lc-tag>
 *   <lc-tag hue="coral" removable (removed)="drop('japan')">japan</lc-tag>
 *   <button lc-tag hue="honey" [selected]="year()" (click)="toggle()">2026</button>
 *
 * Unlike `lc-chip`, its color is content chosen by people and means nothing to the interface.
 */
@Component({
  selector: 'lc-tag, button[lc-tag], a[lc-tag]',
  exportAs: 'lcTag',
  imports: [LcIcon],
  template: `
    <span class="lc-tag__label" [id]="labelId"><ng-content /></span>
    @if (removable() && !isNativeControl) {
      <button
        type="button"
        class="lc-tag__remove"
        [id]="labelId + '-remove'"
        [attr.aria-label]="intl.removeTag"
        [attr.aria-labelledby]="labelId + '-remove ' + labelId"
        (click)="$event.stopPropagation(); removed.emit()"
      >
        <lc-icon>close</lc-icon>
      </button>
    }
  `,
  styleUrl: 'tag.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.aria-pressed]': 'isButton ? selected() : null',
  },
})
export class LcTag {
  protected readonly intl = inject(LcIntl);
  protected readonly labelId = inject(_IdGenerator).getId('lc-tag-');
  private readonly tagName = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName;
  protected readonly isButton = this.tagName === 'BUTTON';
  /** A button cannot hold another one, so these are never removable. */
  protected readonly isNativeControl = this.isButton || this.tagName === 'A';

  readonly hue = input<LcHue>('mist');
  readonly size = input<LcTagSize>('md');
  /** Leave it unset on buttons that do not toggle. */
  readonly selected = input<boolean | undefined>(undefined);
  readonly removable = input(false, { transform: booleanAttribute });
  readonly removed = output<void>();

  protected readonly hostClasses = computed(
    () =>
      `lc-tag lc-tag--${this.size()} ${lcHueClass(this.hue())}${this.selected() ? ' lc-tag--selected' : ''}`,
  );
}

/** Row of tags that wraps. */
@Directive({ selector: 'lc-tag-set, [lcTagSet]', host: { class: 'lc-tag-set' } })
export class LcTagSet {}
