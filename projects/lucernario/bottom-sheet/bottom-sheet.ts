import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ComponentType } from '@angular/cdk/portal';
import { inject, Injectable, InjectionToken, TemplateRef } from '@angular/core';
import { LcDialog, LcDialogConfig } from '@xutyxd/lucernario/dialog';

/** Reference to an open bottom sheet: `inject(LcBottomSheetRef)`. */
export { DialogRef as LcBottomSheetRef } from '@angular/cdk/dialog';

/** Data passed with `config.data`: `inject(LC_BOTTOM_SHEET_DATA)`. */
export const LC_BOTTOM_SHEET_DATA: InjectionToken<any> = DIALOG_DATA;

export type LcBottomSheetConfig<D = unknown> = Omit<LcDialogConfig<D>, 'variant' | 'position'>;

/**
 * Panel that slides up from the bottom edge, for short action lists on small screens.
 * Use the dialog parts (`lc-dialog-header`, `lcDialogContent`…) inside it.
 */
@Injectable({ providedIn: 'root' })
export class LcBottomSheet {
  private readonly dialog = inject(LcDialog);

  open<R = unknown, D = unknown, C = unknown>(
    content: ComponentType<C> | TemplateRef<C>,
    config: LcBottomSheetConfig<D> = {},
  ): DialogRef<R, C> {
    return this.dialog.open<R, D, C>(content, { ...config, variant: 'sheet' });
  }
}
