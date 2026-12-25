import { afterNextRender, Component, viewChild } from '@angular/core';
import { LcBadge } from '@xutyxd/lucernario/badge';
import { LcButton } from '@xutyxd/lucernario/button';
import { LC_CARD } from '@xutyxd/lucernario/card';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LcInput } from '@xutyxd/lucernario/input';
import { LcPaginator } from '@xutyxd/lucernario/paginator';
import { LC_SORT, LcSort, LcSortHeader } from '@xutyxd/lucernario/sort';
import { LC_TABLE, LcTableDataSource, LcTable } from '@xutyxd/lucernario/table';
import preview from '../.storybook/preview';

interface Session {
  id: string;
  device: string;
  issued: string;
  status: 'current' | 'passkey' | 'idle' | 'expiring';
}

const DEVICES = ['macOS 15.2 · Firefox 133', 'iOS 18.1 · Safari', 'Linux 6.11 · Terminal', 'Windows 11 · Edge', 'Android 15 · Chrome'];
const CITIES = ['Tokyo', 'Osaka', 'Kyoto', 'Sapporo', 'Fukuoka'];
const STATUSES: Session['status'][] = ['passkey', 'idle', 'expiring'];
const SESSIONS: Session[] = Array.from({ length: 23 }, (_, i) => ({
  id: `ses_${(0x8c19e04a + i * 7919).toString(16).slice(-8)}`,
  device: `${DEVICES[i % 5]} (${CITIES[(i * 3) % 5]}, JP)`,
  issued: `2026-12-${String(20 - (i % 19)).padStart(2, '0')} ${String((9 + i) % 24).padStart(2, '0')}:${String((i * 13) % 60).padStart(2, '0')}`,
  status: i === 0 ? 'current' : STATUSES[i % 3],
}));

const BADGE = { current: 'primary', passkey: 'secondary', idle: 'neutral', expiring: 'tertiary' } as const;

@Component({
  selector: 'lc-table-demo',
  imports: [...LC_TABLE, ...LC_SORT, ...LC_CARD, ...LC_FORM_FIELD_DIRECTIVES, LcPaginator, LcBadge, LcButton, LcInput, LcIcon],
  template: `
    <lc-card>
      <lc-card-header>
        <span>Recent files</span>
        <button lc-button="tonal" color="error" size="sm">Revoke other sessions</button>
      </lc-card-header>
      <div style="padding: 12px 24px">
        <lc-form-field style="max-width: 320px">
          <lc-icon lcPrefix>search</lc-icon>
          <input lcInput aria-label="Filter sessions" placeholder="Filter…" (input)="sessions.filter = $any($event.target).value" />
        </lc-form-field>
      </div>
      <div class="lc-table-container">
        <table lc-table [dataSource]="sessions" lcSort lcSortActive="issued" lcSortDirection="desc" interactive>
          <ng-container lcColumnDef="id">
            <th lc-header-cell *lcHeaderCellDef lc-sort-header>Session ID</th>
            <td lc-cell *lcCellDef="let s" class="lc-cell--mono">{{ s.id }}</td>
          </ng-container>
          <ng-container lcColumnDef="device">
            <th lc-header-cell *lcHeaderCellDef>Device / location</th>
            <td lc-cell *lcCellDef="let s">{{ s.device }}</td>
          </ng-container>
          <ng-container lcColumnDef="issued">
            <th lc-header-cell *lcHeaderCellDef lc-sort-header>Issued at</th>
            <td lc-cell *lcCellDef="let s" class="lc-cell--mono lc-cell--muted">{{ s.issued }}</td>
          </ng-container>
          <ng-container lcColumnDef="status">
            <th lc-header-cell *lcHeaderCellDef lc-sort-header>Status</th>
            <td lc-cell *lcCellDef="let s"><lc-badge [color]="badge[s.status]">{{ s.status }}</lc-badge></td>
          </ng-container>
          <ng-container lcColumnDef="action">
            <th lc-header-cell *lcHeaderCellDef class="lc-cell--end">Action</th>
            <td lc-cell *lcCellDef="let s" class="lc-cell--end">
              @if (s.status === 'current') { <span class="lc-caption">This device</span> }
              @else { <button lc-button="tonal" color="error" size="sm">Revoke</button> }
            </td>
          </ng-container>
          <tr lc-header-row *lcHeaderRowDef="columns"></tr>
          <tr lc-row *lcRowDef="let row; columns: columns"></tr>
          <tr *lcNoDataRow><td [attr.colspan]="columns.length">No sessions match the filter.</td></tr>
        </table>
      </div>
      <lc-paginator [pageSize]="5" [pageSizeOptions]="[5, 10, 25]" />
    </lc-card>
  `,
})
class TableDemo {
  readonly columns = ['id', 'device', 'issued', 'status', 'action'];
  readonly badge = BADGE;
  readonly sessions = new LcTableDataSource(SESSIONS);
  private readonly sort = viewChild.required(LcSort);
  private readonly paginator = viewChild.required(LcPaginator);

  constructor() {
    afterNextRender(() => {
      this.sessions.sort = this.sort();
      this.sessions.paginator = this.paginator();
    });
  }
}

const meta = preview.meta({
  title: 'Components/Table',
  component: LcTable,
  subcomponents: { LcSort, LcSortHeader, LcPaginator },
  parameters: {
    docs: {
      description: {
        component:
          'Data table on a native `<table>`, built on `@angular/cdk/table` with the `mat-table` API. ' +
          '`LcTableDataSource` filters, sorts (`@xutyxd/lucernario/sort`) and pages (`@xutyxd/lucernario/paginator`) on the client. ' +
          'Cell helpers: `.lc-cell--mono`, `.lc-cell--muted`, `.lc-cell--end`. Import `LC_TABLE` from `@xutyxd/lucernario/table`.',
      },
    },
  },
});

export const SortFilterPage = meta.story({
  name: 'Sort, filter & page',
  render: () => ({ moduleMetadata: { imports: [TableDemo] }, template: '<lc-table-demo />' }),
});
