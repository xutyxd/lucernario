import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  LOCALE_ID,
  ViewEncapsulation,
} from '@angular/core';
import { LcHue } from '@xutyxd/lucernario/core';
import { LcSheets } from './sheets';

/**
 * Card of a folder that is a rule, drawn with that rule.
 *
 *   <a lc-folder name="Travel" [count]="1284" description="photo and travel"
 *      [all]="[['sky'], ['water']]" routerLink="/folders/12"></a>
 */
@Component({
  selector: 'a[lc-folder], button[lc-folder]',
  exportAs: 'lcFolder',
  imports: [LcSheets],
  template: `
    <lc-sheets [all]="all()" [none]="none()" />
    <span class="lc-folder__caption">
      <span class="lc-folder__name">{{ name() }}</span>
      @if (countText()) {
        <span class="lc-folder__count">{{ countText() }}</span>
      }
      @if (description()) {
        <span class="lc-folder__description">{{ description() }}</span>
      }
      <ng-content />
    </span>
  `,
  styleUrl: 'folder.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'lc-folder' },
})
export class LcFolder {
  private readonly locale = inject(LOCALE_ID);

  readonly name = input.required<string>();
  /** The rule in words. The drawing alone does not explain it to everyone. */
  readonly description = input('');
  readonly count = input<number | string | null>(null);
  /** See `lc-sheets`. */
  readonly all = input<readonly (readonly LcHue[])[]>([]);
  readonly none = input<readonly LcHue[]>([]);

  protected readonly countText = computed(() => {
    const count = this.count();
    return typeof count === 'number'
      ? new Intl.NumberFormat(this.locale, { useGrouping: true }).format(count)
      : count;
  });
}
