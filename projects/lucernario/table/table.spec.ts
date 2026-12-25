import { Component, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LcPaginator } from '@xutyxd/lucernario/paginator';
import { LcSort } from '@xutyxd/lucernario/sort';
import { firstValueFrom } from 'rxjs';
import { LcTableDataSource } from './table';

interface Row {
  id: string;
  n: number;
}

const ROWS: Row[] = [
  { id: 'b', n: 2 },
  { id: 'a', n: 10 },
  { id: 'c', n: 1 },
];

@Component({
  imports: [LcSort, LcPaginator],
  template: `<div lcSort lcSortActive="n" lcSortDirection="desc"></div><lc-paginator [pageSize]="2" />`,
})
class Host {
  readonly sort = viewChild.required(LcSort);
  readonly paginator = viewChild.required(LcPaginator);
}

describe('LcTableDataSource', () => {
  it('filters on any value', async () => {
    const source = new LcTableDataSource(ROWS);
    source.filter = 'C';
    expect(await firstValueFrom(source.connect())).toEqual([{ id: 'c', n: 1 }]);
  });

  it('sorts numbers numerically', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const source = new LcTableDataSource(ROWS);
    source.sort = fixture.componentInstance.sort();
    const rows = await firstValueFrom(source.connect());
    expect(rows.map((r) => r.n)).toEqual([10, 2, 1]);
  });

  it('pages and reports the length to the paginator', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const paginator = fixture.componentInstance.paginator();
    paginator.pageIndex.set(1);
    const source = new LcTableDataSource(ROWS);
    source.paginator = paginator;
    expect(await firstValueFrom(source.connect())).toEqual([{ id: 'c', n: 1 }]);
    expect(paginator.length()).toBe(3);
  });
});
