import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LC_HUES, lcHueOf } from '@xutyxd/lucernario/core';
import { LcTag } from './tag';

@Component({
  imports: [LcTag],
  template: `
    <lc-tag hue="coral" removable (removed)="removed = removed + 1">japan</lc-tag>
    <button lc-tag hue="sky" removable [selected]="on()">photo</button>
    <button lc-tag>open</button>
  `,
})
class Host {
  readonly on = signal(false);
  removed = 0;
}

describe('LcTag', () => {
  it('sets its hue, toggles as a button and names what it removes', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    const [toggle, plain] = root.querySelectorAll<HTMLElement>('button[lc-tag]');

    expect(root.querySelector('lc-tag')!.classList).toContain('lc-hue-coral');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(plain.hasAttribute('aria-pressed')).toBe(false);

    fixture.componentInstance.on.set(true);
    await fixture.whenStable();
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.classList).toContain('lc-tag--selected');

    // A button never nests the remove button.
    expect(root.querySelectorAll('.lc-tag__remove').length).toBe(1);
    const remove = root.querySelector<HTMLElement>('.lc-tag__remove')!;
    const name = remove
      .getAttribute('aria-labelledby')!
      .split(' ')
      .map((id) => root.querySelector(`#${id}`)!)
      .map((el) => el.getAttribute('aria-label') ?? el.textContent)
      .join(' ');
    expect(name).toBe('Remove tag japan');
    remove.click();
    expect(fixture.componentInstance.removed).toBe(1);
  });

  it('gives the same text the same hue, never the colorless one', () => {
    const words = Array.from({ length: 300 }, (_, i) => `tag ${i}`);
    const hues = new Set(words.map(lcHueOf));
    expect(words.map(lcHueOf)).toEqual(words.map(lcHueOf));
    expect(hues.has('mist')).toBe(false);
    expect(hues.size).toBe(LC_HUES.length - 1);
  });
});
