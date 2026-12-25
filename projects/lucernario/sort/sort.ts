import { CdkColumnDef } from '@angular/cdk/table';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  inject,
  input,
  model,
  OnInit,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

export type LcSortDirection = 'asc' | 'desc' | '';

export interface LcSortState {
  active: string;
  direction: LcSortDirection;
}

export interface LcSortable {
  id: string;
  start: LcSortDirection | null;
  disableClear: boolean | null;
}

/**
 * Sorting state for a table. Pair it with `lc-sort-header` on header cells and
 * `LcTableDataSource.sort`, or listen to `(sortChange)` for server-side sorting.
 *
 *   <table lc-table lcSort [(lcSortActive)]="column" [dataSource]="rows">…
 */
@Directive({
  selector: '[lcSort]',
  exportAs: 'lcSort',
})
export class LcSort {
  readonly active = model('', { alias: 'lcSortActive' });
  readonly direction = model<LcSortDirection>('', { alias: 'lcSortDirection' });
  /** First direction when a header is clicked. */
  readonly start = input<'asc' | 'desc'>('asc', { alias: 'lcSortStart' });
  /** Skips the unsorted state when cycling. */
  readonly disableClear = input(false, { alias: 'lcSortDisableClear', transform: booleanAttribute });
  readonly disabled = input(false, { alias: 'lcSortDisabled', transform: booleanAttribute });
  readonly sortChange = output<LcSortState>();

  /** Sorts by a column, cycling its direction if it is already active. */
  sort(sortable: LcSortable): void {
    if (this.active() !== sortable.id) {
      this.active.set(sortable.id);
      this.direction.set(sortable.start ?? this.start());
    } else {
      this.direction.set(this.nextDirection(sortable));
    }
    this.sortChange.emit({ active: this.active(), direction: this.direction() });
  }

  private nextDirection(sortable: LcSortable): LcSortDirection {
    const start = sortable.start ?? this.start();
    const cycle: LcSortDirection[] = start === 'desc' ? ['desc', 'asc'] : ['asc', 'desc'];
    if (!(sortable.disableClear ?? this.disableClear())) cycle.push('');
    const next = cycle.indexOf(this.direction()) + 1;
    return cycle[next >= cycle.length ? 0 : next];
  }
}

/**
 * Sortable column header. Uses the column name from `lcColumnDef`, or `lc-sort-header="id"`.
 *
 *   <th lc-header-cell *lcHeaderCellDef lc-sort-header>Issued at</th>
 */
@Component({
  selector: '[lc-sort-header]',
  exportAs: 'lcSortHeader',
  imports: [LcIcon],
  template: `
    <button
      type="button"
      class="lc-sort-header__button"
      [disabled]="isDisabled()"
      [attr.aria-description]="description()"
      (click)="toggle()"
    >
      <ng-content />
      <lc-icon class="lc-sort-header__arrow" [size]="16" aria-hidden="true">
        {{ direction() === 'desc' ? 'arrow_downward' : 'arrow_upward' }}
      </lc-icon>
    </button>
  `,
  styleUrl: 'sort.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-sort-header',
    '[class.lc-sort-header--sorted]': 'direction() !== ""',
    '[class.lc-sort-header--end]': 'arrowPosition() === "before"',
    '[attr.aria-sort]': 'ariaSort()',
  },
})
export class LcSortHeader implements LcSortable, OnInit {
  private readonly sorter = inject(LcSort, { optional: true });
  private readonly columnDef = inject(CdkColumnDef, { optional: true });
  private readonly intl = inject(LcIntl);

  readonly idInput = input('', { alias: 'lc-sort-header' });
  readonly startInput = input<LcSortDirection | null>(null, { alias: 'start' });
  readonly disableClearInput = input<boolean | null>(null, { alias: 'disableClear' });
  readonly disabled = input(false, { alias: 'sortHeaderDisabled', transform: booleanAttribute });
  /** `before` puts the arrow before the label, for end-aligned columns. */
  readonly arrowPosition = input<'before' | 'after'>('after');

  private readonly resolvedId = signal('');
  get id(): string {
    return this.resolvedId();
  }
  get start() {
    return this.startInput();
  }
  get disableClear() {
    return this.disableClearInput();
  }

  protected readonly direction = computed<LcSortDirection>(() =>
    this.sorter && this.resolvedId() && this.sorter.active() === this.resolvedId() ? this.sorter.direction() : '',
  );
  protected readonly isDisabled = computed(() => this.disabled() || !!this.sorter?.disabled());
  protected readonly ariaSort = computed(() =>
    this.direction() === 'asc' ? 'ascending' : this.direction() === 'desc' ? 'descending' : 'none',
  );
  protected readonly description = computed(() =>
    this.direction() === 'asc' ? this.intl.sortAscending : this.direction() === 'desc' ? this.intl.sortDescending : null,
  );

  ngOnInit(): void {
    this.resolvedId.set(this.idInput() || this.columnDef?.name || '');
  }

  toggle(): void {
    if (!this.sorter || this.isDisabled()) return;
    this.sorter.sort(this);
  }
}

export const LC_SORT = [LcSort, LcSortHeader] as const;
