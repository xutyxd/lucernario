import { TestBed } from '@angular/core/testing';
import { LcHue } from '@xutyxd/lucernario/core';
import { LcSheets } from './sheets';

async function draw(all: LcHue[][], none: LcHue[] = []) {
  const fixture = TestBed.createComponent(LcSheets);
  fixture.componentRef.setInput('all', all);
  fixture.componentRef.setInput('none', none);
  await fixture.whenStable();
  return Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.lc-sheet'));
}
const css = (el: HTMLElement, name: string) => el.style.getPropertyValue(`--lc-sheet-${name}`);

describe('LcSheets', () => {
  it('draws one sheet per condition and an empty one for exclusions', async () => {
    const sheets = await draw([['sage'], ['peach', 'honey']], ['mist', 'rose']);
    expect(sheets.map((s) => s.classList.contains('lc-sheet--empty'))).toEqual([false, false, true]);
    // "Any of these" goes from one hue to the other, and each sheet shows the one behind.
    expect(css(sheets[1], 'from')).toBe('var(--lc-hue-peach)');
    expect(css(sheets[1], 'to')).toBe('var(--lc-hue-honey)');
    expect(css(sheets[1], 'behind')).toBe('var(--lc-hue-sage)');
    expect(css(sheets[2], 'behind')).toBe('var(--lc-hue-honey)');
  });

  it('stays inside its box and keeps the exclusion with any number of conditions', async () => {
    for (let n = 0; n <= 9; n++) {
      for (const none of [[], ['mist']] as LcHue[][]) {
        const sheets = await draw(Array.from({ length: n }, () => ['sky'] as LcHue[]), none);
        expect(sheets.length).toBeGreaterThan(0);
        expect(sheets.length).toBeLessThanOrEqual(5);
        expect(sheets.at(-1)!.classList.contains('lc-sheet--empty')).toBe(none.length > 0 || n === 0);
        for (const sheet of sheets) {
          const left = parseFloat(css(sheet, 'left'));
          expect(left).toBeGreaterThanOrEqual(0);
          expect(left + parseFloat(css(sheet, 'width'))).toBeLessThanOrEqual(100);
        }
      }
    }
  });
});
