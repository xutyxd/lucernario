import { _IdGenerator } from '@angular/cdk/a11y';
import { CdkDialogContainer, Dialog, DIALOG_DATA, DialogConfig, DialogRef } from '@angular/cdk/dialog';
import { createGlobalPositionStrategy } from '@angular/cdk/overlay';
import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import { ComponentType } from '@angular/cdk/portal';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  inject,
  Injectable,
  InjectionToken,
  Injector,
  input,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LcColor, lcColorClass, LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { map, Observable } from 'rxjs';

/** Reference to an open dialog: `inject(LcDialogRef)` inside dialog content. */
export { DialogRef as LcDialogRef } from '@angular/cdk/dialog';

/** Data passed with `config.data`: `inject(LC_DIALOG_DATA)`. */
export const LC_DIALOG_DATA: InjectionToken<any> = DIALOG_DATA;

/**
 * `standard` centred card, `alert` centred confirmation (role alertdialog),
 * `drawer` full-height side panel, `sheet` bottom sheet.
 */
export type LcDialogVariant = 'standard' | 'alert' | 'drawer' | 'sheet';

export interface LcDialogConfig<D = unknown> extends Omit<DialogConfig<D, DialogRef<unknown, unknown>>, 'container'> {
  variant?: LcDialogVariant;
  /** Drawer side. */
  position?: 'start' | 'end';
}

/** App-wide defaults for every dialog. */
export const LC_DIALOG_DEFAULT_OPTIONS = new InjectionToken<LcDialogConfig>('LC_DIALOG_DEFAULT_OPTIONS');

const WIDTHS: Record<LcDialogVariant, string> = {
  standard: '520px',
  alert: '440px',
  drawer: '420px',
  sheet: '100%',
};

/** Global styles for dialog panels; loaded once by `LcDialog`. */
@Component({
  template: '',
  styleUrl: 'dialog.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Without it Angular takes every style loader for the same component, and only loads the first
  host: { 'lc-dialog-styles': '' },
})
export class _LcDialogStyles {}

/**
 * Opens modal dialogs, drawers and bottom sheets, built on `@angular/cdk/dialog`.
 *
 *   const ref = inject(LcDialog).open(RenameKeyDialog, { data: { key } });
 *   ref.closed.subscribe((name) => …);
 */
@Injectable({ providedIn: 'root' })
export class LcDialog {
  private readonly dialog = inject(Dialog);
  private readonly injector = inject(Injector);
  private readonly defaults = inject(LC_DIALOG_DEFAULT_OPTIONS, { optional: true });
  private readonly styleLoader = inject(_CdkPrivateStyleLoader);

  get openDialogs(): readonly DialogRef<unknown, unknown>[] {
    return this.dialog.openDialogs;
  }

  open<R = unknown, D = unknown, C = unknown>(
    content: ComponentType<C> | TemplateRef<C>,
    config: LcDialogConfig<D> = {},
  ): DialogRef<R, C> {
    this.styleLoader.load(_LcDialogStyles);
    const merged = { ...this.defaults, ...config } as LcDialogConfig<D>;
    const variant = merged.variant ?? 'standard';
    const position = merged.position ?? 'end';
    const panelClass = [
      'lc-dialog-panel',
      `lc-dialog-panel--${variant}`,
      ...(variant === 'drawer' ? [`lc-dialog-panel--${position}`] : []),
      ...[merged.panelClass ?? []].flat(),
    ];

    let positionStrategy = merged.positionStrategy;
    if (!positionStrategy && variant === 'drawer') {
      const strategy = createGlobalPositionStrategy(this.injector).top('0');
      positionStrategy = position === 'end' ? strategy.right('0') : strategy.left('0');
    } else if (!positionStrategy && variant === 'sheet') {
      positionStrategy = createGlobalPositionStrategy(this.injector).bottom('0').centerHorizontally();
    }

    return this.dialog.open<R, D, C>(content, {
      ...merged,
      role: merged.role ?? (variant === 'alert' ? 'alertdialog' : 'dialog'),
      width: merged.width ?? WIDTHS[variant],
      maxWidth: merged.maxWidth ?? (variant === 'sheet' ? '640px' : 'calc(100vw - 32px)'),
      height: merged.height ?? (variant === 'drawer' ? '100%' : undefined),
      maxHeight: merged.maxHeight ?? (variant === 'drawer' ? '100%' : 'calc(100vh - 32px)'),
      autoFocus: merged.autoFocus ?? (variant === 'alert' ? 'first-tabbable' : 'first-heading'),
      backdropClass: merged.backdropClass ?? 'lc-overlay-scrim',
      panelClass,
      positionStrategy,
    } as DialogConfig<D, DialogRef<R, C>>);
  }

  /**
   * Opens a ready-made confirmation. Emits true when confirmed, false otherwise.
   *
   *   dialog.confirm({ label: 'Warn // Session revoke', title: 'Revoke Tokyo session?',
   *                    message: 'It ends immediately.', confirmText: 'Revoke session', color: 'error' })
   */
  confirm(options: LcConfirmOptions): Observable<boolean> {
    return this.open<boolean, LcConfirmOptions>(LcConfirmDialog, {
      variant: 'alert',
      data: options,
      disableClose: options.disableClose,
    }).closed.pipe(map((result) => result === true));
  }

  closeAll(): void {
    this.dialog.closeAll();
  }
}

/**
 * First line of a dialog: a label and a close button. With a color, light of that color comes in from the top.
 *
 *   <lc-dialog-header color="error">Warn // Session revoke</lc-dialog-header>
 */
@Component({
  selector: 'lc-dialog-header',
  imports: [LcIconButton, LcIcon],
  template: `
    <span class="lc-dialog__label"><ng-content /></span>
    @if (closable()) {
      <button
        lc-icon-button="text"
        size="sm"
        type="button"
        class="lc-dialog__close"
        [attr.aria-label]="intl.close"
        (click)="ref?.close()"
      >
        <lc-icon>close</lc-icon>
      </button>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
})
export class LcDialogHeader {
  protected readonly intl = inject(LcIntl);
  protected readonly ref = inject(DialogRef, { optional: true });
  readonly color = input<LcColor | null>(null);
  readonly closable = input(true, { transform: booleanAttribute });
  protected readonly classes = computed(
    () => `lc-dialog__header ${this.color() ? 'lc-dialog__header--colored ' + lcColorClass(this.color()) : ''}`,
  );
}

/** Dialog heading; labels the dialog for screen readers. */
@Directive({
  selector: '[lcDialogTitle]',
  exportAs: 'lcDialogTitle',
  host: { class: 'lc-dialog__title', '[id]': 'id()' },
})
export class LcDialogTitle implements OnInit, OnDestroy {
  readonly id = input(inject(_IdGenerator).getId('lc-dialog-title-'));
  private readonly ref = inject(DialogRef, { optional: true });

  ngOnInit(): void {
    // Deferred, so the change does not land in the middle of a check. The container marks itself dirty.
    queueMicrotask(() => this.container?._addAriaLabelledBy(this.id()));
  }

  ngOnDestroy(): void {
    this.container?._removeAriaLabelledBy(this.id());
  }

  private get container(): CdkDialogContainer | undefined {
    return this.ref?.containerInstance as CdkDialogContainer | undefined;
  }
}

/** Scrollable body of a dialog. */
@Directive({
  selector: '[lcDialogContent], lc-dialog-content',
  host: { class: 'lc-dialog__content' },
})
export class LcDialogContent {}

/** Footer with the dialog buttons. */
@Directive({
  selector: '[lcDialogActions], lc-dialog-actions',
  host: {
    class: 'lc-dialog__actions',
    '[class.lc-dialog__actions--start]': 'align() === "start"',
    '[class.lc-dialog__actions--center]': 'align() === "center"',
  },
})
export class LcDialogActions {
  readonly align = input<'start' | 'center' | 'end'>('end');
}

/** Closes the dialog with an optional result: `<button lc-button [lcDialogClose]="true">`. */
@Directive({
  selector: '[lcDialogClose]',
  exportAs: 'lcDialogClose',
  host: { '(click)': 'close()', '[attr.type]': 'type()' },
})
export class LcDialogClose {
  private readonly ref = inject(DialogRef, { optional: true });
  readonly result = input<unknown>(undefined, { alias: 'lcDialogClose' });
  readonly type = input<'submit' | 'button' | 'reset'>('button');

  protected close(): void {
    this.ref?.close(this.result());
  }
}

export interface LcConfirmOptions {
  title: string;
  message?: string;
  /** Label in the header. */
  label?: string;
  confirmText?: string;
  cancelText?: string;
  /** Header and confirm button color. Default `error`. */
  color?: LcColor;
  disableClose?: boolean;
}

@Component({
  selector: 'lc-confirm-dialog',
  imports: [LcDialogHeader, LcDialogTitle, LcDialogContent, LcDialogActions, LcDialogClose, LcButton],
  template: `
    @if (data.label) {
      <lc-dialog-header [color]="color">{{ data.label }}</lc-dialog-header>
    }
    <div lcDialogContent>
      <h2 lcDialogTitle>{{ data.title }}</h2>
      @if (data.message) {
        <p class="lc-dialog__message">{{ data.message }}</p>
      }
    </div>
    <div lcDialogActions>
      <button lc-button="soft" [lcDialogClose]="false">{{ data.cancelText ?? 'Cancel' }}</button>
      <button lc-button="tonal" [color]="color" [lcDialogClose]="true">{{ data.confirmText ?? 'Confirm' }}</button>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LcConfirmDialog {
  protected readonly data = inject<LcConfirmOptions>(DIALOG_DATA);
  protected readonly color = this.data.color ?? 'error';
}

export const LC_DIALOG = [
  LcDialogHeader,
  LcDialogTitle,
  LcDialogContent,
  LcDialogActions,
  LcDialogClose,
] as const;
