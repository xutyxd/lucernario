import { LiveAnnouncer } from '@angular/cdk/a11y';
import { createGlobalPositionStrategy, createOverlayRef, OverlayRef } from '@angular/cdk/overlay';
import { ComponentPortal, ComponentType } from '@angular/cdk/portal';
import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injectable,
  InjectionToken,
  Injector,
  ViewEncapsulation,
} from '@angular/core';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LcColor, lcColorClass, LcIntl } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { Observable, Subject } from 'rxjs';

export interface LcSnackBarConfig<D = unknown> {
  /** Milliseconds before it hides itself. 0 keeps it until dismissed. Default 5000 (0 with an action). */
  duration?: number;
  /** Dot color. Default `secondary`. */
  color?: LcColor;
  /** Leading icon. */
  icon?: string;
  /** Shows a close button. */
  dismissible?: boolean;
  politeness?: 'polite' | 'assertive' | 'off';
  horizontalPosition?: 'start' | 'center' | 'end';
  verticalPosition?: 'top' | 'bottom';
  panelClass?: string | string[];
  data?: D;
}

export interface LcSnackBarDismiss {
  dismissedByAction: boolean;
}

/** Data of a component opened with `openFromComponent`: `inject(LC_SNACK_BAR_DATA)`. */
export const LC_SNACK_BAR_DATA = new InjectionToken<any>('LC_SNACK_BAR_DATA');

/** App-wide defaults. */
export const LC_SNACK_BAR_DEFAULT_OPTIONS = new InjectionToken<LcSnackBarConfig>('LC_SNACK_BAR_DEFAULT_OPTIONS');

export class LcSnackBarRef<C = unknown> {
  /** The component instance, for `openFromComponent`. */
  instance!: C;
  private readonly afterDismissedSubject = new Subject<LcSnackBarDismiss>();
  private readonly actionSubject = new Subject<void>();
  private timer: ReturnType<typeof setTimeout> | undefined;
  private dismissedByAction = false;

  constructor(
    private readonly overlayRef: OverlayRef,
    readonly config: LcSnackBarConfig,
  ) {}

  dismiss(): void {
    clearTimeout(this.timer);
    if (!this.overlayRef.hasAttached()) return;
    this.overlayRef.dispose();
    this.afterDismissedSubject.next({ dismissedByAction: this.dismissedByAction });
    this.afterDismissedSubject.complete();
    this.actionSubject.complete();
  }

  dismissWithAction(): void {
    this.dismissedByAction = true;
    this.actionSubject.next();
    this.dismiss();
  }

  afterDismissed(): Observable<LcSnackBarDismiss> {
    return this.afterDismissedSubject;
  }

  onAction(): Observable<void> {
    return this.actionSubject;
  }

  /** @internal */
  startTimer(duration: number): void {
    clearTimeout(this.timer);
    if (duration > 0) this.timer = setTimeout(() => this.dismiss(), duration);
  }
}

interface SimpleSnackBarData {
  message: string;
  action?: string;
}

@Component({
  selector: 'lc-simple-snack-bar',
  imports: [LcButton, LcIconButton, LcIcon],
  template: `
    @if (ref.config.icon) {
      <lc-icon class="lc-snack-bar__icon">{{ ref.config.icon }}</lc-icon>
    } @else {
      <span class="lc-snack-bar__dot" aria-hidden="true"></span>
    }
    <span class="lc-snack-bar__message">{{ data.message }}</span>
    @if (data.action) {
      <button lc-button="text" size="sm" type="button" [color]="ref.config.color ?? 'secondary'"
        (click)="ref.dismissWithAction()">
        {{ data.action }}
      </button>
    }
    @if (ref.config.dismissible) {
      <button lc-icon-button="text" size="sm" type="button" [attr.aria-label]="intl.dismiss" (click)="ref.dismiss()">
        <lc-icon>close</lc-icon>
      </button>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'lc-simple-snack-bar' },
})
export class LcSimpleSnackBar {
  protected readonly intl = inject(LcIntl);
  protected readonly ref = inject(LcSnackBarRef);
  protected readonly data = inject<SimpleSnackBarData>(LC_SNACK_BAR_DATA);
}

/** Global snack bar styles; loaded once by `LcSnackBar`. */
@Component({
  template: '',
  styleUrl: 'snackbar.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Without it Angular takes every style loader for the same component, and only loads the first
  host: { 'lc-snack-bar-styles': '' },
})
export class _LcSnackBarStyles {}

/**
 * Brief status messages at the edge of the screen. One at a time; a new one replaces the old.
 *
 *   inject(LcSnackBar).open('Session revoked', 'Undo', { color: 'error' }).onAction().subscribe(undo);
 */
@Injectable({ providedIn: 'root' })
export class LcSnackBar {
  private readonly injector = inject(Injector);
  private readonly live = inject(LiveAnnouncer);
  private readonly styleLoader = inject(_CdkPrivateStyleLoader);
  private readonly defaults = inject(LC_SNACK_BAR_DEFAULT_OPTIONS, { optional: true });
  private current: LcSnackBarRef | null = null;

  open(message: string, action?: string, config: LcSnackBarConfig = {}): LcSnackBarRef<LcSimpleSnackBar> {
    const merged = { ...this.defaults, ...config };
    const ref = this.attach(LcSimpleSnackBar, merged, { message, action } satisfies SimpleSnackBarData, !!action);
    if (merged.politeness !== 'off') {
      this.live.announce(action ? `${message} ${action}` : message, merged.politeness ?? 'polite');
    }
    return ref;
  }

  openFromComponent<C, D = unknown>(component: ComponentType<C>, config: LcSnackBarConfig<D> = {}): LcSnackBarRef<C> {
    return this.attach(component, { ...this.defaults, ...config }, config.data, false);
  }

  dismiss(): void {
    this.current?.dismiss();
  }

  private attach<C>(component: ComponentType<C>, config: LcSnackBarConfig, data: unknown, hasAction: boolean) {
    this.current?.dismiss();
    this.styleLoader.load(_LcSnackBarStyles);

    const horizontal = config.horizontalPosition ?? 'center';
    const vertical = config.verticalPosition ?? 'bottom';
    let position = createGlobalPositionStrategy(this.injector);
    position = vertical === 'top' ? position.top('16px') : position.bottom('16px');
    position =
      horizontal === 'center' ? position.centerHorizontally() : horizontal === 'start' ? position.left('16px') : position.right('16px');

    const overlayRef = createOverlayRef(this.injector, {
      positionStrategy: position,
      panelClass: ['lc-snack-bar', lcColorClass(config.color ?? 'secondary'), ...[config.panelClass ?? []].flat()],
    });
    const ref = new LcSnackBarRef<C>(overlayRef, config);
    const injector = Injector.create({
      parent: this.injector,
      providers: [
        { provide: LcSnackBarRef, useValue: ref },
        { provide: LC_SNACK_BAR_DATA, useValue: data },
      ],
    });
    // Announced through LiveAnnouncer, so the panel itself stays silent.
    ref.instance = overlayRef.attach(new ComponentPortal(component, null, injector)).instance;

    ref.startTimer(config.duration ?? (hasAction ? 0 : 5000));
    ref.afterDismissed().subscribe(() => {
      if (this.current === ref) this.current = null;
    });
    this.current = ref;
    return ref;
  }
}
