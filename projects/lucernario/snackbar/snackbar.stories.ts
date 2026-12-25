import { Component, inject } from '@angular/core';
import { LcButton } from '@xutyxd/lucernario/button';
import { LcSnackBar } from '@xutyxd/lucernario/snackbar';
import preview from '../.storybook/preview';

@Component({
  selector: 'lc-snack-bar-demo',
  imports: [LcButton],
  template: `
    <div class="lc-story-row">
      <button lc-button (click)="saved()">Saved</button>
      <button lc-button="tonal" color="error" (click)="revoked()">Revoke with undo</button>
      <button lc-button (click)="sticky()">Sticky, top end</button>
    </div>
  `,
})
class SnackBarDemo {
  private readonly snackBar = inject(LcSnackBar);

  saved(): void {
    this.snackBar.open('Profile traits saved', undefined, { color: 'primary', icon: 'check_circle' });
  }

  revoked(): void {
    const ref = this.snackBar.open('Session ses_3a71b92f revoked', 'Undo', { color: 'error', duration: 6000 });
    ref.onAction().subscribe(() => this.snackBar.open('Session restored', undefined, { color: 'primary' }));
  }

  sticky(): void {
    this.snackBar.open('New sign-in from Osaka, JP', undefined, {
      duration: 0,
      dismissible: true,
      color: 'tertiary',
      horizontalPosition: 'end',
      verticalPosition: 'top',
    });
  }
}

const meta = preview.meta({
  title: 'Components/Snack bar',
  parameters: {
    docs: {
      description: {
        component:
          'Brief messages at the edge of the screen, announced to screen readers. ' +
          '`inject(LcSnackBar).open(message, action?, config?)`. Import from `@xutyxd/lucernario/snackbar`.',
      },
    },
  },
});

export const Messages = meta.story({
  render: () => ({ moduleMetadata: { imports: [SnackBarDemo] }, template: '<lc-snack-bar-demo />' }),
});
