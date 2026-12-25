import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LC_TABS } from './tabs';

@Component({
  imports: [...LC_TABS],
  template: `
    <lc-tab-group [(selectedIndex)]="index">
      <lc-tab label="One">First</lc-tab>
      <lc-tab label="Two" disabled>Second</lc-tab>
      <lc-tab label="Three">Third</lc-tab>
    </lc-tab-group>`,
})
class Host {
  index = 0;
}

describe('LcTabGroup', () => {
  it('selects tabs on click and skips disabled ones', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const tabs = fixture.nativeElement.querySelectorAll('[role=tab]');
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(fixture.nativeElement.querySelector('[role=tabpanel]').textContent).toContain('First');

    tabs[1].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.index).toBe(0);

    tabs[2].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.index).toBe(2);
    expect(fixture.nativeElement.querySelector('[role=tabpanel]').textContent).toContain('Third');
  });
});
