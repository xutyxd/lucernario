import { TestBed } from '@angular/core/testing';
import { LcParts } from './parts';

async function render(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(LcParts);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  const host: HTMLElement = fixture.nativeElement;
  const cells = Array.from(host.querySelectorAll<HTMLElement>('.lc-part'));
  return { host, cells, light: cells.map((c) => c.style.getPropertyValue('--lc-part-light')) };
}

describe('LcParts', () => {
  it('lights each part where it belongs, whatever the order', async () => {
    const { host, cells, light } = await render({ total: 4, done: [3, 0], active: new Set([1, 0]) });
    expect(light).toEqual(['100%', '0%', '0%', '100%']);
    // A part that already arrived is not active any more.
    expect(cells.map((c) => c.classList.contains('lc-part--active'))).toEqual([
      false,
      true,
      false,
      false,
    ]);
    expect(host.getAttribute('aria-valuenow')).toBe('2');
    expect(host.getAttribute('aria-valuetext')).toBe('2 of 4 parts');
  });

  it('groups parts when there are more than cells, without losing any', async () => {
    const all = Array.from({ length: 321 }, (_, i) => i);
    const full = await render({ total: 321, maxCells: 100, done: all });
    expect(full.cells.length).toBe(100);
    expect(new Set(full.light)).toEqual(new Set(['100%']));
    const lastMissing = await render({ total: 321, maxCells: 100, done: all.slice(0, -1) });
    expect(lastMissing.light.filter((l) => l !== '100%').length).toBe(1);
  });

  it('renders nothing for an empty file', async () => {
    expect((await render({ total: 0 })).cells.length).toBe(0);
  });
});
