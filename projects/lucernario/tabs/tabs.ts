import { _IdGenerator, FocusableOption, FocusKeyManager } from '@angular/cdk/a11y';
import { ENTER, hasModifierKey, SPACE } from '@angular/cdk/keycodes';
import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  Injector,
  input,
  model,
  output,
  TemplateRef,
  viewChild,
  viewChildren,
  ViewEncapsulation,
} from '@angular/core';

/** Custom label content: `<ng-template lcTabLabel><lc-icon>key</lc-icon> Passkeys</ng-template>`. */
@Directive({ selector: 'ng-template[lcTabLabel]' })
export class LcTabLabel {
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}

/** Lazily rendered tab content: `<ng-template lcTabContent>…</ng-template>`. */
@Directive({ selector: 'ng-template[lcTabContent]' })
export class LcTabContent {
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}

/** One tab of a `lc-tab-group`. */
@Component({
  selector: 'lc-tab',
  exportAs: 'lcTab',
  template: '<ng-template><ng-content /></ng-template>',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LcTab {
  readonly label = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
  readonly labelTemplate = contentChild(LcTabLabel);
  readonly lazyContent = contentChild(LcTabContent);
  readonly implicitContent = viewChild.required(TemplateRef);
  readonly content = computed(() => this.lazyContent()?.template ?? this.implicitContent());
}

/** Focusable header button, used by the keyboard manager. */
@Directive({ selector: '[lcTabHeader]' })
export class LcTabHeader implements FocusableOption {
  readonly element = inject<ElementRef<HTMLButtonElement>>(ElementRef);
  readonly tabDisabled = input(false, { alias: 'lcTabHeader' });
  get disabled(): boolean {
    return this.tabDisabled();
  }
  focus(): void {
    this.element.nativeElement.focus();
  }
}

export class LcTabChangeEvent {
  constructor(
    readonly index: number,
    readonly tab: LcTab,
  ) {}
}

/**
 * Row of tabs. The selected one is a tinted pill.
 *
 *   <lc-tab-group [(selectedIndex)]="section">
 *     <span lcTabGroupAside class="lc-code-sm">AAL2 VERIFIED</span>
 *     <lc-tab label="01 // Security & sessions">…</lc-tab>
 *     <lc-tab label="02 // Profile traits">…</lc-tab>
 *   </lc-tab-group>
 */
@Component({
  selector: 'lc-tab-group',
  exportAs: 'lcTabGroup',
  imports: [NgTemplateOutlet, LcTabHeader],
  template: `
    <div class="lc-tab-group__bar">
      <div class="lc-tab-group__list" role="tablist" [attr.aria-label]="ariaLabel()" (keydown)="onKeydown($event)">
        @for (tab of tabs(); track tab) {
          <button
            type="button"
            role="tab"
            class="lc-tab-group__tab"
            [lcTabHeader]="tab.disabled()"
            [id]="tabId($index)"
            [class.lc-tab-group__tab--active]="$index === selectedIndex()"
            [attr.aria-selected]="$index === selectedIndex()"
            [attr.aria-controls]="panelId($index)"
            [attr.aria-label]="tab.ariaLabel()"
            [attr.aria-disabled]="tab.disabled() || null"
            [attr.tabindex]="$index === focusIndex() ? 0 : -1"
            (click)="select($index)"
            (focus)="focusIndexChange($index)"
          >
            @if (tab.labelTemplate(); as label) {
              <ng-container [ngTemplateOutlet]="label.template" />
            } @else {
              {{ tab.label() }}
            }
          </button>
        }
      </div>
      <ng-content select="[lcTabGroupAside]" />
    </div>
    @for (tab of tabs(); track tab) {
      @if ($index === selectedIndex()) {
        <div
          class="lc-tab-group__panel"
          role="tabpanel"
          tabindex="0"
          [id]="panelId($index)"
          [attr.aria-labelledby]="tabId($index)"
        >
          <ng-container [ngTemplateOutlet]="tab.content()" />
        </div>
      }
    }
  `,
  styleUrl: 'tabs.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-tab-group',
    '[class.lc-tab-group--stretch]': 'stretch()',
  },
})
export class LcTabGroup {
  private readonly injector = inject(Injector);
  private readonly baseId = inject(_IdGenerator).getId('lc-tab-group-');

  readonly selectedIndex = model(0);
  /** Tabs share the full width of the bar. */
  readonly stretch = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
  readonly selectedTabChange = output<LcTabChangeEvent>();

  readonly tabs = contentChildren(LcTab);
  private readonly headers = viewChildren(LcTabHeader);
  protected readonly focusIndex = computed(() => this.selectedIndex());

  private readonly keyManager = new FocusKeyManager(this.headers, this.injector)
    .withHorizontalOrientation('ltr')
    .withHomeAndEnd()
    .withWrap();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.keyManager.destroy());
  }

  select(index: number): void {
    const tab = this.tabs()[index];
    if (!tab || tab.disabled() || index === this.selectedIndex()) return;
    this.selectedIndex.set(index);
    this.selectedTabChange.emit(new LcTabChangeEvent(index, tab));
  }

  protected tabId(index: number): string {
    return `${this.baseId}-tab-${index}`;
  }

  protected panelId(index: number): string {
    return `${this.baseId}-panel-${index}`;
  }

  protected focusIndexChange(index: number): void {
    this.keyManager.updateActiveItem(index);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if ((event.keyCode === ENTER || event.keyCode === SPACE) && !hasModifierKey(event)) {
      const index = this.keyManager.activeItemIndex;
      if (index != null && index >= 0) {
        event.preventDefault();
        this.select(index);
      }
      return;
    }
    this.keyManager.onKeydown(event);
  }
}

/**
 * Tab-styled navigation for routes.
 *
 *   <nav lc-tab-nav-bar aria-label="Account">
 *     <a lc-tab-link routerLink="security" routerLinkActive #rla="routerLinkActive" [active]="rla.isActive">Security</a>
 *   </nav>
 */
@Component({
  selector: 'nav[lc-tab-nav-bar]',
  exportAs: 'lcTabNavBar',
  template: '<div class="lc-tab-group__list"><ng-content /></div><ng-content select="[lcTabGroupAside]" />',
  styleUrl: 'tabs.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'lc-tab-group__bar lc-tab-nav-bar' },
})
export class LcTabNavBar {}

@Directive({
  selector: 'a[lc-tab-link]',
  exportAs: 'lcTabLink',
  host: {
    class: 'lc-tab-group__tab',
    '[class.lc-tab-group__tab--active]': 'active()',
    '[attr.aria-current]': 'active() ? "page" : null',
    '[attr.aria-disabled]': 'disabled() || null',
    '[attr.tabindex]': 'disabled() ? -1 : null',
  },
})
export class LcTabLink {
  readonly active = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
}

export const LC_TABS = [LcTabGroup, LcTab, LcTabLabel, LcTabContent, LcTabNavBar, LcTabLink] as const;
