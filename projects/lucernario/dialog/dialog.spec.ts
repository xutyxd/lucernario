import { ApplicationRef as ApplicationRefLike } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LcDialog } from './dialog';

describe('LcDialog', () => {
  afterEach(() => TestBed.inject(LcDialog).closeAll());

  it('confirm() resolves true when the confirm button is pressed', async () => {
    const dialog = TestBed.inject(LcDialog);
    let result: boolean | undefined;
    dialog.confirm({ title: 'Revoke session?', confirmText: 'Revoke' }).subscribe((r) => (result = r));
    await TestBed.inject(ApplicationRefLike).whenStable();

    const pane = document.querySelector('.lc-dialog-panel')!;
    expect(pane.querySelector('[role=alertdialog]')).not.toBeNull();
    const confirm = [...pane.querySelectorAll('button')].find((b) => b.textContent?.includes('Revoke'))!;
    confirm.click();
    expect(result).toBe(true);
  });

  it('confirm() resolves false on cancel', async () => {
    const dialog = TestBed.inject(LcDialog);
    let result: boolean | undefined;
    dialog.confirm({ title: 'Revoke session?' }).subscribe((r) => (result = r));
    await TestBed.inject(ApplicationRefLike).whenStable();
    const cancel = [...document.querySelectorAll('.lc-dialog-panel button')].find((b) => b.textContent?.includes('Cancel'))!;
    (cancel as HTMLButtonElement).click();
    expect(result).toBe(false);
  });

  it('takes its accessible name from the title', async () => {
    TestBed.inject(LcDialog).confirm({ title: 'Delete folder?' }).subscribe();
    await TestBed.inject(ApplicationRefLike).whenStable();
    const container = document.querySelector('[role=alertdialog]')!;
    const title = document.querySelector('.lc-dialog__title')!;
    expect(title.id).not.toBe('');
    expect(container.getAttribute('aria-labelledby')).toBe(title.id);
  });
});
