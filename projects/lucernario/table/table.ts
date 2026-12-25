import { _isNumberValue } from '@angular/cdk/coercion';
import { DataSource } from '@angular/cdk/collections';
import {
  CDK_ROW_TEMPLATE,
  CDK_TABLE,
  CdkCell,
  CdkCellDef,
  CdkCellOutlet,
  CdkColumnDef,
  CdkFooterCell,
  CdkFooterCellDef,
  CdkFooterRow,
  CdkFooterRowDef,
  CdkHeaderCell,
  CdkHeaderCellDef,
  CdkHeaderRow,
  CdkHeaderRowDef,
  CdkNoDataRow,
  CdkRow,
  CdkRowDef,
  CdkTable,
  DataRowOutlet,
  FooterRowOutlet,
  HeaderRowOutlet,
  NoDataRowOutlet,
  STICKY_POSITIONING_LISTENER,
} from '@angular/cdk/table';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  Directive,
  Input,
  ModelSignal,
  OutputRef,
  Signal,
  ViewEncapsulation,
} from '@angular/core';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { BehaviorSubject, combineLatest, map, merge, Observable, of, startWith, Subject, Subscription } from 'rxjs';

/**
 * Data table on a native `<table>`, built on `@angular/cdk/table` with the same API as `mat-table`.
 *
 *   <table lc-table [dataSource]="sessions" interactive>
 *     <ng-container lcColumnDef="id">
 *       <th lc-header-cell *lcHeaderCellDef>Session ID</th>
 *       <td lc-cell *lcCellDef="let s" class="lc-cell--mono">{{ s.id }}</td>
 *     </ng-container>
 *     <tr lc-header-row *lcHeaderRowDef="columns"></tr>
 *     <tr lc-row *lcRowDef="let row; columns: columns"></tr>
 *     <tr *lcNoDataRow><td [attr.colspan]="columns.length">No sessions</td></tr>
 *   </table>
 */
@Component({
  selector: 'table[lc-table]',
  exportAs: 'lcTable',
  imports: [HeaderRowOutlet, DataRowOutlet, NoDataRowOutlet, FooterRowOutlet],
  template: `
    <ng-content select="caption" />
    <ng-content select="colgroup, col" />
    <thead role="rowgroup"><ng-container headerRowOutlet /></thead>
    <tbody role="rowgroup">
      <ng-container rowOutlet />
      <ng-container noDataRowOutlet />
    </tbody>
    <tfoot role="rowgroup"><ng-container footerRowOutlet /></tfoot>
  `,
  styleUrl: 'table.scss',
  encapsulation: ViewEncapsulation.None,
  // The CDK table drives its own rendering.
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [
    { provide: CdkTable, useExisting: LcTable },
    { provide: CDK_TABLE, useExisting: LcTable },
    { provide: STICKY_POSITIONING_LISTENER, useValue: null },
  ],
  host: {
    class: 'lc-table',
    '[class.lc-table--fixed]': 'fixedLayout',
    '[class.lc-table--interactive]': 'interactive',
    '[class.lc-table--dense]': 'dense',
  },
})
export class LcTable<T> extends CdkTable<T> {
  protected override stickyCssClass = 'lc-table-sticky';
  protected override needsPositionStickyOnElement = false;
  /** Highlights rows on hover, for clickable rows. */
  @Input({ transform: booleanAttribute }) interactive = false;
  /** Smaller row padding. */
  @Input({ transform: booleanAttribute }) dense = false;
}

@Directive({
  selector: '[lcCellDef]',
  providers: [{ provide: CdkCellDef, useExisting: LcCellDef }],
})
export class LcCellDef extends CdkCellDef {}

@Directive({
  selector: '[lcHeaderCellDef]',
  providers: [{ provide: CdkHeaderCellDef, useExisting: LcHeaderCellDef }],
})
export class LcHeaderCellDef extends CdkHeaderCellDef {}

@Directive({
  selector: '[lcFooterCellDef]',
  providers: [{ provide: CdkFooterCellDef, useExisting: LcFooterCellDef }],
})
export class LcFooterCellDef extends CdkFooterCellDef {}

@Directive({
  selector: '[lcColumnDef]',
  providers: [{ provide: CdkColumnDef, useExisting: LcColumnDef }],
})
export class LcColumnDef extends CdkColumnDef {
  @Input('lcColumnDef')
  override get name(): string {
    return this._name;
  }
  override set name(name: string) {
    this._setNameInput(name);
  }

  protected override _updateColumnCssClassName(): void {
    super._updateColumnCssClassName();
    this._columnCssClassName!.push(`lc-column-${this.cssClassFriendlyName}`);
  }
}

@Directive({
  selector: 'th[lc-header-cell]',
  host: { class: 'lc-header-cell', role: 'columnheader' },
})
export class LcHeaderCell extends CdkHeaderCell {}

@Directive({
  selector: 'td[lc-footer-cell]',
  host: { class: 'lc-footer-cell' },
})
export class LcFooterCell extends CdkFooterCell {}

@Directive({
  selector: 'td[lc-cell]',
  host: { class: 'lc-cell' },
})
export class LcCell extends CdkCell {}

@Directive({
  selector: '[lcHeaderRowDef]',
  providers: [{ provide: CdkHeaderRowDef, useExisting: LcHeaderRowDef }],
  inputs: [
    { name: 'columns', alias: 'lcHeaderRowDef' },
    { name: 'sticky', alias: 'lcHeaderRowDefSticky', transform: booleanAttribute },
  ],
})
export class LcHeaderRowDef extends CdkHeaderRowDef {}

@Directive({
  selector: '[lcFooterRowDef]',
  providers: [{ provide: CdkFooterRowDef, useExisting: LcFooterRowDef }],
  inputs: [
    { name: 'columns', alias: 'lcFooterRowDef' },
    { name: 'sticky', alias: 'lcFooterRowDefSticky', transform: booleanAttribute },
  ],
})
export class LcFooterRowDef extends CdkFooterRowDef {}

@Directive({
  selector: '[lcRowDef]',
  providers: [{ provide: CdkRowDef, useExisting: LcRowDef }],
  inputs: [
    { name: 'columns', alias: 'lcRowDefColumns' },
    { name: 'when', alias: 'lcRowDefWhen' },
  ],
})
export class LcRowDef<T> extends CdkRowDef<T> {}

@Component({
  selector: 'tr[lc-header-row]',
  exportAs: 'lcHeaderRow',
  template: CDK_ROW_TEMPLATE,
  imports: [CdkCellOutlet],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [{ provide: CdkHeaderRow, useExisting: LcHeaderRow }],
  host: { class: 'lc-header-row', role: 'row' },
})
export class LcHeaderRow extends CdkHeaderRow {}

@Component({
  selector: 'tr[lc-footer-row]',
  exportAs: 'lcFooterRow',
  template: CDK_ROW_TEMPLATE,
  imports: [CdkCellOutlet],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [{ provide: CdkFooterRow, useExisting: LcFooterRow }],
  host: { class: 'lc-footer-row', role: 'row' },
})
export class LcFooterRow extends CdkFooterRow {}

@Component({
  selector: 'tr[lc-row]',
  exportAs: 'lcRow',
  template: CDK_ROW_TEMPLATE,
  imports: [CdkCellOutlet],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [{ provide: CdkRow, useExisting: LcRow }],
  host: { class: 'lc-row', role: 'row' },
})
export class LcRow extends CdkRow {}

/** Row shown when no data rows are rendered: `<tr *lcNoDataRow>…</tr>`. */
@Directive({
  selector: 'ng-template[lcNoDataRow]',
  providers: [{ provide: CdkNoDataRow, useExisting: LcNoDataRow }],
})
export class LcNoDataRow extends CdkNoDataRow {
  override _cellSelector = 'td, lc-cell, [lc-cell], .lc-cell';
  constructor() {
    super();
    this._contentClassNames.push('lc-no-data-row', 'lc-row');
    this._cellClassNames.push('lc-cell', 'lc-no-data-cell');
  }
}

export const LC_TABLE = [
  LcTable,
  LcCellDef,
  LcHeaderCellDef,
  LcFooterCellDef,
  LcColumnDef,
  LcHeaderCell,
  LcFooterCell,
  LcCell,
  LcHeaderRowDef,
  LcFooterRowDef,
  LcRowDef,
  LcHeaderRow,
  LcFooterRow,
  LcRow,
  LcNoDataRow,
] as const;

/** What `LcTableDataSource` needs from a sort directive (`LcSort` matches it). */
export interface LcTableSort {
  readonly active: Signal<string>;
  readonly direction: Signal<'asc' | 'desc' | ''>;
  readonly sortChange: OutputRef<unknown>;
}

/** What `LcTableDataSource` needs from a paginator (`LcPaginator` matches it). */
export interface LcTablePaginator {
  readonly pageIndex: ModelSignal<number>;
  readonly pageSize: Signal<number>;
  readonly length: ModelSignal<number>;
  readonly page: OutputRef<unknown>;
}

/**
 * Client-side data source with filtering, sorting and paging, like `MatTableDataSource`.
 *
 *   readonly sessions = new LcTableDataSource(SESSIONS);
 *   constructor() { afterNextRender(() => { this.sessions.sort = this.sort(); this.sessions.paginator = this.paginator(); }); }
 */
export class LcTableDataSource<T> extends DataSource<T> {
  private readonly dataStream: BehaviorSubject<T[]>;
  private readonly filterStream = new BehaviorSubject('');
  private readonly renderData = new BehaviorSubject<T[]>([]);
  private readonly internalPageChanges = new Subject<void>();
  private renderSub: Subscription | null = null;
  private _sort: LcTableSort | null = null;
  private _paginator: LcTablePaginator | null = null;

  /** The data after filtering, before sorting and paging. */
  filteredData: T[] = [];

  constructor(initialData: T[] = []) {
    super();
    this.dataStream = new BehaviorSubject(initialData);
    this.updateSubscription();
  }

  get data(): T[] {
    return this.dataStream.value;
  }
  set data(data: T[]) {
    this.dataStream.next(Array.isArray(data) ? data : []);
  }

  /** Text the rows are filtered by (see `filterPredicate`). */
  get filter(): string {
    return this.filterStream.value;
  }
  set filter(filter: string) {
    this.filterStream.next(filter);
  }

  get sort(): LcTableSort | null {
    return this._sort;
  }
  set sort(sort: LcTableSort | null | undefined) {
    this._sort = sort ?? null;
    this.updateSubscription();
  }

  get paginator(): LcTablePaginator | null {
    return this._paginator;
  }
  set paginator(paginator: LcTablePaginator | null | undefined) {
    this._paginator = paginator ?? null;
    this.updateSubscription();
  }

  /** Value a row is sorted by for a column. Numeric strings sort as numbers. */
  sortingDataAccessor = (data: T, column: string): string | number => {
    const value = (data as Record<string, unknown>)[column];
    if (_isNumberValue(value)) {
      const n = Number(value);
      return n < Number.MAX_SAFE_INTEGER ? n : (value as string);
    }
    return value as string;
  };

  sortData = (data: T[], sort: LcTableSort): T[] => {
    const active = sort.active();
    const direction = sort.direction();
    if (!active || !direction) return data;
    return data.sort((a, b) => {
      let valueA: string | number = this.sortingDataAccessor(a, active);
      let valueB: string | number = this.sortingDataAccessor(b, active);
      if (typeof valueA !== typeof valueB) {
        if (typeof valueA === 'number') valueA = String(valueA);
        if (typeof valueB === 'number') valueB = String(valueB);
      }
      let result = 0;
      if (valueA != null && valueB != null) result = valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
      else if (valueA != null) result = 1;
      else if (valueB != null) result = -1;
      return result * (direction === 'asc' ? 1 : -1);
    });
  };

  /** Whether a row matches the filter. Default: any value contains the text, case-insensitively. */
  filterPredicate = (data: T, filter: string): boolean => {
    const needle = filter.trim().toLowerCase();
    return Object.values(data as object).some((value) => `${value}`.toLowerCase().includes(needle));
  };

  connect(): Observable<T[]> {
    if (!this.renderSub) this.updateSubscription();
    return this.renderData;
  }

  disconnect(): void {
    this.renderSub?.unsubscribe();
    this.renderSub = null;
  }

  private updateSubscription(): void {
    const sortChange = this._sort ? outputToObservable(this._sort.sortChange).pipe(startWith(null)) : of(null);
    const pageChange = this._paginator
      ? merge(outputToObservable(this._paginator.page), this.internalPageChanges).pipe(startWith(null))
      : of(null);
    const filtered = combineLatest([this.dataStream, this.filterStream]).pipe(map(([data]) => this.filterData(data)));
    const ordered = combineLatest([filtered, sortChange]).pipe(
      map(([data]) => (this._sort ? this.sortData(data.slice(), this._sort) : data)),
    );
    const paged = combineLatest([ordered, pageChange]).pipe(map(([data]) => this.pageData(data)));
    this.renderSub?.unsubscribe();
    this.renderSub = paged.subscribe((data) => this.renderData.next(data));
  }

  private filterData(data: T[]): T[] {
    const filter = this.filter;
    this.filteredData = !filter ? data : data.filter((row) => this.filterPredicate(row, filter));
    this.updatePaginator(this.filteredData.length);
    return this.filteredData;
  }

  private pageData(data: T[]): T[] {
    const paginator = this._paginator;
    if (!paginator) return data;
    const start = paginator.pageIndex() * paginator.pageSize();
    return data.slice(start, start + paginator.pageSize());
  }

  private updatePaginator(length: number): void {
    const paginator = this._paginator;
    if (!paginator) return;
    paginator.length.set(length);
    const lastPage = Math.max(Math.ceil(length / paginator.pageSize()) - 1, 0);
    if (paginator.pageIndex() > lastPage) {
      paginator.pageIndex.set(lastPage);
      queueMicrotask(() => this.internalPageChanges.next());
    }
  }
}
