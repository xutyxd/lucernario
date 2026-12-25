import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  numberAttribute,
  ViewEncapsulation,
} from '@angular/core';
import { LcIntl } from '@xutyxd/lucernario/core';

/** Indexes of parts, from 0. */
export type LcPartIndexes = ReadonlySet<number> | readonly number[];

const toSet = (parts: LcPartIndexes): ReadonlySet<number> =>
  parts instanceof Set ? parts : new Set(parts as readonly number[]);

/**
 * Map of a transfer that moves in parts, several at a time and out of order. Each cell lights up
 * when its part arrives, so a retry or a gap is visible, unlike in a plain progress bar.
 *
 *   <lc-parts [total]="320" [done]="arrived()" [active]="inFlight()" aria-label="holiday.mov" />
 *
 * With more parts than `maxCells`, each cell stands for several and lights up little by little.
 * `done` and `active` are compared by reference: pass a new set when they change.
 */
@Component({
  selector: 'lc-parts',
  exportAs: 'lcParts',
  template: `
    @for (cell of cells(); track $index) {
      <span
        class="lc-part"
        [class.lc-part--active]="cell.active"
        [style.--lc-part-light]="cell.light"
        [style.--lc-part-at]="cell.at"
      ></span>
    }
  `,
  styleUrl: 'parts.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-parts',
    role: 'progressbar',
    'aria-valuemin': '0',
    '[attr.aria-valuemax]': 'total()',
    '[attr.aria-valuenow]': 'doneCount()',
    '[attr.aria-valuetext]': 'intl.partsLabel(doneCount(), total())',
  },
})
export class LcParts {
  protected readonly intl = inject(LcIntl);

  readonly total = input.required({
    transform: (v: unknown) => Math.max(0, Math.floor(numberAttribute(v, 0))),
  });
  readonly done = input<LcPartIndexes>([]);
  /** Parts on their way right now. */
  readonly active = input<LcPartIndexes>([]);
  readonly maxCells = input(120, {
    transform: (v: unknown) => Math.max(1, Math.floor(numberAttribute(v, 120))),
  });

  private readonly doneSet = computed(() => toSet(this.done()));
  private readonly activeSet = computed(() => toSet(this.active()));
  protected readonly doneCount = computed(() => this.doneSet().size);

  protected readonly cells = computed(() => {
    const total = this.total();
    const count = Math.min(total, this.maxCells());
    const done = this.doneSet();
    const active = this.activeSet();

    return Array.from({ length: count }, (_, i) => {
      const from = Math.floor((i * total) / count);
      const to = Math.floor(((i + 1) * total) / count);
      let arrived = 0;
      let moving = false;
      for (let part = from; part < to; part++) {
        if (done.has(part)) arrived++;
        else if (active.has(part)) moving = true;
      }
      return {
        light: `${Math.round((arrived / (to - from)) * 100)}%`,
        at: `${Math.round((i / Math.max(1, count - 1)) * 100)}%`,
        active: moving,
      };
    });
  });
}
