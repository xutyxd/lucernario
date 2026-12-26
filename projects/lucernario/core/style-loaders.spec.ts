import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import { TestBed } from '@angular/core/testing';
import { LcBadgeStyles } from '@xutyxd/lucernario/badge';
import { _LcButtonStyles } from '@xutyxd/lucernario/button';
import { _LcDialogStyles } from '@xutyxd/lucernario/dialog';
import { _LcDropTargetStyles } from '@xutyxd/lucernario/dropzone';
import { _LcSnackBarStyles } from '@xutyxd/lucernario/snackbar';

describe('Style loaders', () => {
  it('load the styles of every one, also when others were loaded before', () => {
    const loader = TestBed.inject(_CdkPrivateStyleLoader);
    [_LcButtonStyles, _LcDropTargetStyles, LcBadgeStyles, _LcSnackBarStyles, _LcDialogStyles].forEach((styles) =>
      loader.load(styles),
    );
    const css = [...document.querySelectorAll('style')].map((style) => style.textContent).join('');

    for (const name of ['.lc-button', '.lc-drop-target', '.lc-badge', '.lc-snack-bar', '.lc-dialog-panel']) {
      expect(css).toContain(name);
    }
  });
});
