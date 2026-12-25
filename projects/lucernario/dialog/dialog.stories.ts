import { Component, inject, signal } from '@angular/core';
import { LcBottomSheet } from '@xutyxd/lucernario/bottom-sheet';
import { LcButton } from '@xutyxd/lucernario/button';
import { LC_DIALOG, LC_DIALOG_DATA, LcDialog, LcDialogRef } from '@xutyxd/lucernario/dialog';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LcInput } from '@xutyxd/lucernario/input';
import { LC_LIST } from '@xutyxd/lucernario/list';
import preview from '../.storybook/preview';

@Component({
  selector: 'lc-rename-key-dialog',
  imports: [...LC_DIALOG, ...LC_FORM_FIELD_DIRECTIVES, LcInput, LcButton],
  template: `
    <lc-dialog-header>Rename</lc-dialog-header>
    <div lcDialogContent>
      <h2 lcDialogTitle>Rename hardware key</h2>
      <lc-form-field>
        <lc-label>Key name</lc-label>
        <input lcInput #name [value]="data.name" />
      </lc-form-field>
    </div>
    <div lcDialogActions>
      <button lc-button lcDialogClose>Cancel</button>
      <button lc-button="filled" (click)="ref.close(name.value)">Save</button>
    </div>
  `,
})
class RenameKeyDialog {
  readonly data = inject<{ name: string }>(LC_DIALOG_DATA);
  readonly ref = inject<LcDialogRef<string>>(LcDialogRef);
}

@Component({
  selector: 'lc-session-drawer',
  imports: [...LC_DIALOG, ...LC_LIST, LcButton, LcIcon],
  template: `
    <lc-dialog-header>Details</lc-dialog-header>
    <div lcDialogContent>
      <h2 lcDialogTitle>ses_3a71b92f</h2>
      <lc-list dense>
        <lc-list-item><span lcListItemOverline>Device</span><span lcListItemTitle>iOS 18.1 · Safari</span></lc-list-item>
        <lc-list-item><span lcListItemOverline>Location</span><span lcListItemTitle>Osaka, JP</span></lc-list-item>
        <lc-list-item><span lcListItemOverline>Issued</span><span lcListItemTitle>2026-12-18 09:42</span></lc-list-item>
        <lc-list-item><span lcListItemOverline>Factors</span><span lcListItemTitle>password · totp</span></lc-list-item>
      </lc-list>
    </div>
    <div lcDialogActions>
      <button lc-button lcDialogClose>Close</button>
      <button lc-button="tonal" color="error"><lc-icon>logout</lc-icon> Revoke</button>
    </div>
  `,
})
class SessionDrawer {}

@Component({
  selector: 'lc-share-sheet',
  imports: [...LC_DIALOG, ...LC_LIST, LcIcon],
  template: `
    <lc-dialog-header>Share</lc-dialog-header>
    <lc-nav-list>
      <button lc-list-item lcDialogClose><lc-icon lcListItemIcon>download</lc-icon><span lcListItemTitle>Download as .txt</span></button>
      <button lc-list-item lcDialogClose><lc-icon lcListItemIcon>print</lc-icon><span lcListItemTitle>Print</span></button>
      <button lc-list-item lcDialogClose><lc-icon lcListItemIcon>content_copy</lc-icon><span lcListItemTitle>Copy to clipboard</span></button>
    </lc-nav-list>
  `,
})
class ShareSheet {}

@Component({
  selector: 'lc-dialog-demo',
  imports: [LcButton, LcIcon],
  template: `
    <div class="lc-story-stack">
      <div class="lc-story-row">
        <button lc-button (click)="rename()">Standard dialog</button>
        <button lc-button="tonal" color="error" (click)="revoke()">Confirm (alert)</button>
        <button lc-button (click)="drawer()"><lc-icon>right_panel_open</lc-icon> Drawer</button>
        <button lc-button (click)="sheet()">Bottom sheet</button>
      </div>
      <span class="lc-code-sm">result: {{ result() }}</span>
    </div>
  `,
})
class DialogDemo {
  private readonly dialog = inject(LcDialog);
  private readonly bottomSheet = inject(LcBottomSheet);
  readonly result = signal('—');

  rename(): void {
    this.dialog
      .open<string>(RenameKeyDialog, { data: { name: 'YubiKey 5C NFC' } })
      .closed.subscribe((name) => this.result.set(name ?? 'cancelled'));
  }

  revoke(): void {
    this.dialog
      .confirm({
        label: 'Close session',
        title: 'Close the session in Tokyo?',
        message: 'Session ses_9f42a81c will be terminated immediately.',
        cancelText: 'Keep active',
        confirmText: 'Revoke session',
      })
      .subscribe((ok) => this.result.set(ok ? 'revoked' : 'kept'));
  }

  drawer(): void {
    this.dialog.open(SessionDrawer, { variant: 'drawer' });
  }

  sheet(): void {
    this.bottomSheet.open(ShareSheet, { ariaLabel: 'Share' });
  }
}

const meta = preview.meta({
  title: 'Components/Dialog',
  parameters: {
    docs: {
      description: {
        component:
          'Cartridge modals on `@angular/cdk/dialog`. `LcDialog.open(component, { variant, data })` with ' +
          '`standard`, `alert`, `drawer` and `sheet` variants; `confirm()` for quick confirmations. ' +
          'Parts: `lc-dialog-header`, `[lcDialogTitle]`, `[lcDialogContent]`, `[lcDialogActions]`, ' +
          '`[lcDialogClose]`. Import from `@xutyxd/lucernario/dialog` (and `@xutyxd/lucernario/bottom-sheet`).',
      },
    },
  },
});

export const Variants = meta.story({
  render: () => ({ moduleMetadata: { imports: [DialogDemo] }, template: '<lc-dialog-demo />' }),
});
