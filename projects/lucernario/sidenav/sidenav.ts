import { CdkTrapFocus } from '@angular/cdk/a11y';
import { ESCAPE, hasModifierKey } from '@angular/cdk/keycodes';
import { BreakpointObserver } from '@angular/cdk/layout';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  Signal,
  signal,
  untracked,
  ViewEncapsulation,
} from '@angular/core';

export type LcSidenavMode = 'over' | 'push' | 'side';

/**
 * Drawer panel inside an `lc-sidenav-container`.
 * `side` sits next to the content, `push` shifts it, `over` floats above it with a scrim.
 */
@Component({
  selector: 'lc-sidenav, lc-drawer',
  exportAs: 'lcSidenav',
  hostDirectives: [CdkTrapFocus],
  template: '<div class="lc-sidenav__inner"><ng-content /></div>',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-sidenav',
    '[class.lc-sidenav--end]': 'position() === "end"',
    '[class.lc-sidenav--opened]': 'opened()',
    '[class]': '"lc-sidenav--" + mode()',
    '[attr.role]': 'mode() === "side" ? null : "dialog"',
    '[attr.aria-modal]': 'mode() === "over" && opened() ? true : null',
    '[attr.inert]': 'opened() ? null : ""',
    '(keydown)': 'onKeydown($event)',
  },
})
export class LcSidenav {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trap = inject(CdkTrapFocus);

  readonly mode = input<LcSidenavMode>('over');
  readonly position = input<'start' | 'end'>('start');
  readonly opened = model(false);
  /** Keeps it open on Escape and scrim clicks. */
  readonly disableClose = input(false, { transform: booleanAttribute });
  /** Focuses the first tabbable element when it opens (in `over` and `push` modes). */
  readonly autoFocus = input(true, { transform: booleanAttribute });
  readonly openedStart = output<void>();
  readonly closedStart = output<void>();

  private restoreFocus: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const modal = this.mode() !== 'side';
      this.trap.enabled = modal && this.opened();
    });
    effect(() => {
      const opened = this.opened();
      untracked(() => {
        if (opened) {
          this.openedStart.emit();
          if (this.mode() !== 'side' && this.autoFocus()) {
            this.restoreFocus = document.activeElement as HTMLElement | null;
            setTimeout(() => this.trap.focusTrap.focusInitialElement());
          }
        } else {
          this.closedStart.emit();
          if (this.restoreFocus && this.element.nativeElement.contains(document.activeElement)) {
            this.restoreFocus.focus();
          }
          this.restoreFocus = null;
        }
      });
    });
  }

  open(): void {
    this.opened.set(true);
  }

  close(): void {
    this.opened.set(false);
  }

  toggle(): void {
    this.opened.update((opened) => !opened);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.keyCode === ESCAPE && !hasModifierKey(event) && !this.disableClose() && this.mode() !== 'side') {
      event.stopPropagation();
      this.close();
    }
  }
}

/** Main content next to the sidenav. */
@Component({
  selector: 'lc-sidenav-content, lc-drawer-content',
  template: '<ng-content />',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'lc-sidenav-content' },
})
export class LcSidenavContent {}

/**
 * Layout with one or two drawers.
 *
 *   <lc-sidenav-container>
 *     <lc-sidenav #nav [mode]="handset() ? 'over' : 'side'" [opened]="!handset()">…</lc-sidenav>
 *     <lc-sidenav-content>…</lc-sidenav-content>
 *   </lc-sidenav-container>
 */
@Component({
  selector: 'lc-sidenav-container, lc-drawer-container',
  exportAs: 'lcSidenavContainer',
  template: `
    <ng-content select="lc-sidenav, lc-drawer" />
    <div
      class="lc-sidenav-scrim"
      aria-hidden="true"
      [class.lc-sidenav-scrim--visible]="scrimVisible()"
      (click)="onScrimClick()"
    ></div>
    <ng-content select="lc-sidenav-content, lc-drawer-content" />
    <ng-content />
  `,
  styleUrl: 'sidenav.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-sidenav-container',
    '[style.--lc-sidenav-push-start]': 'push("start")',
    '[style.--lc-sidenav-push-end]': 'push("end")',
  },
})
export class LcSidenavContainer {
  readonly sidenavs = contentChildren(LcSidenav);
  /** Shows a scrim behind `push` drawers too (always shown for `over`). */
  readonly hasBackdrop = input<boolean | null>(null);

  protected readonly scrimVisible = computed(() =>
    this.sidenavs().some(
      (s) => s.opened() && (s.mode() === 'over' || (s.mode() === 'push' && this.hasBackdrop() !== false)),
    ),
  );

  protected push(position: 'start' | 'end'): string {
    const sidenav = this.sidenavs().find((s) => s.position() === position);
    if (!sidenav?.opened() || sidenav.mode() === 'over') return '0px';
    return 'var(--lc-sidenav-width)';
  }

  close(): void {
    this.sidenavs().forEach((s) => s.mode() !== 'side' && s.close());
  }

  protected onScrimClick(): void {
    this.sidenavs().forEach((s) => s.mode() !== 'side' && !s.disableClose() && s.close());
  }
}

/**
 * Signal that is true while the viewport matches `query` (narrow screens by default), handy for
 * switching a sidenav to `over` mode. Call it in an injection context.
 */
export function lcBreakpointMatches(query = '(max-width: 839.98px)'): Signal<boolean> {
  const observer = inject(BreakpointObserver);
  const matches = signal(observer.isMatched(query));
  const sub = observer.observe(query).subscribe((state) => matches.set(state.matches));
  inject(DestroyRef).onDestroy(() => sub.unsubscribe());
  return matches.asReadonly();
}

export const LC_SIDENAV = [LcSidenavContainer, LcSidenav, LcSidenavContent] as const;
