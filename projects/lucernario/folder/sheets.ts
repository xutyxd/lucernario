import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { LcHue } from '@xutyxd/lucernario/core';

/** More sheets than these would only be noise. */
const MAX_SHEETS = 5;

interface Sheet {
  readonly empty: boolean;
  readonly styles: Record<string, string>;
}

const hue = (name: LcHue | undefined) => (name ? `var(--lc-hue-${name})` : 'transparent');

/**
 * Drawing of a rule with sheets of opal glass: one per condition that has to be met, tinted with
 * the hues of its tags, and an empty one when something is left out. Decorative: write the rule
 * next to it.
 *
 *   photo, and 2025 or 2026, but not work
 *   <lc-sheets [all]="[['sky'], ['peach', 'honey']]" [none]="['mist']" />
 *
 * The blur between sheets is painted, because a real `backdrop-filter` per sheet would be too much
 * for a phone showing dozens of folders.
 */
@Component({
  selector: 'lc-sheets',
  template: `
    @for (sheet of sheets(); track $index) {
      <span class="lc-sheet" [class.lc-sheet--empty]="sheet.empty" [style]="sheet.styles"></span>
    }
  `,
  styleUrl: 'folder.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': '"lc-sheets lc-sheets--" + size()', 'aria-hidden': 'true' },
})
export class LcSheets {
  /** One entry per condition that must be met. Several hues in one mean "any of these". */
  readonly all = input<readonly (readonly LcHue[])[]>([]);
  /** What the rule leaves out. Any number of them is drawn as one empty sheet. */
  readonly none = input<readonly LcHue[]>([]);
  /** `sm` works as an icon in lists and trees. */
  readonly size = input<'sm' | 'md'>('md');

  protected readonly sheets = computed<Sheet[]>(() => {
    const hasNone = this.none().length > 0;
    const groups: (readonly LcHue[])[] = this.all().slice(0, MAX_SHEETS - (hasNone ? 1 : 0));
    const entries = hasNone || !groups.length ? [...groups, null] : groups;
    const total = entries.length;
    const middle = (total - 1) / 2;
    const small = this.size() === 'sm';
    // Percentages of the box: the more sheets, the narrower and the closer.
    const width = small ? 56 : [36, 36, 36, 31, 28][total - 1];
    const step = small ? Math.min(24, 44 / Math.max(1, total - 1)) : [0, 21, 21, 17.5, 16][total - 1];
    const overlap = (width - step) / width;

    return entries.map((group, i) => {
      const turn = total === 1 ? -2 : (i - middle) * 6 + (i % 2 ? 1.5 : -1.5);
      return {
        empty: group === null,
        styles: {
          '--lc-sheet-width': `${width}%`,
          '--lc-sheet-left': `${(50 + (i - middle) * step - width / 2).toFixed(2)}%`,
          '--lc-sheet-turn': `${turn}deg`,
          '--lc-sheet-drop': `${i % 2 ? 4 : -2}%`,
          '--lc-sheet-from': hue(group?.[0]),
          '--lc-sheet-to': hue(group?.at(-1)),
          '--lc-sheet-behind': i ? hue(entries[i - 1]?.at(-1)) : 'transparent',
          '--lc-sheet-overlap': `${(overlap * 100).toFixed(1)}%`,
        },
      };
    });
  });
}
