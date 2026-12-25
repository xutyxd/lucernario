import { _IdGenerator } from '@angular/cdk/a11y';
import { CdkAccordion, CdkAccordionItem } from '@angular/cdk/accordion';
import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  contentChild,
  Directive,
  inject,
  input,
  signal,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

/** Groups expansion panels. With `multi`, several can be open at once. */
@Directive({
  selector: 'lc-accordion',
  exportAs: 'lcAccordion',
  hostDirectives: [{ directive: CdkAccordion, inputs: ['multi'] }],
  host: { class: 'lc-accordion' },
})
export class LcAccordion {
  readonly accordion = inject(CdkAccordion);

  openAll(): void {
    this.accordion.openAll();
  }

  closeAll(): void {
    this.accordion.closeAll();
  }
}

/** Content rendered only when the panel first opens: `<ng-template lcExpansionPanelContent>`. */
@Directive({ selector: 'ng-template[lcExpansionPanelContent]' })
export class LcExpansionPanelContent {
  readonly template = inject<TemplateRef<unknown>>(TemplateRef);
}

/** Panel title inside the header. */
@Directive({ selector: 'lc-panel-title', host: { class: 'lc-expansion-panel__title' } })
export class LcPanelTitle {}

/** Secondary text inside the header, after the title. */
@Directive({ selector: 'lc-panel-description', host: { class: 'lc-expansion-panel__description' } })
export class LcPanelDescription {}

/** Buttons at the bottom of an open panel. */
@Directive({ selector: 'lc-action-row', host: { class: 'lc-expansion-panel__actions' } })
export class LcActionRow {}

/**
 * Collapsible panel.
 *
 *   <lc-expansion-panel>
 *     <lc-expansion-panel-header>
 *       <lc-panel-title>Recovery codes</lc-panel-title>
 *       <lc-panel-description>8 of 10 left</lc-panel-description>
 *     </lc-expansion-panel-header>
 *     …
 *   </lc-expansion-panel>
 */
@Component({
  selector: 'lc-expansion-panel',
  exportAs: 'lcExpansionPanel',
  imports: [NgTemplateOutlet],
  template: `
    <ng-content select="lc-expansion-panel-header" />
    <div
      class="lc-expansion-panel__body"
      role="region"
      [id]="bodyId"
      [attr.aria-labelledby]="headerId"
      [attr.inert]="item.expanded ? null : ''"
    >
      <div class="lc-expansion-panel__clip">
        <div class="lc-expansion-panel__content">
          <ng-content />
          @if (lazyContent(); as lazy) {
            @if (rendered()) {
              <ng-container [ngTemplateOutlet]="lazy.template" />
            }
          }
        </div>
        <ng-content select="lc-action-row" />
      </div>
    </div>
  `,
  styleUrl: 'expansion.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: CdkAccordionItem,
      inputs: ['expanded', 'disabled'],
      outputs: ['opened', 'closed', 'expandedChange'],
    },
  ],
  host: {
    class: 'lc-expansion-panel',
    '[class.lc-expansion-panel--expanded]': 'item.expanded',
    '[class.lc-expansion-panel--disabled]': 'item.disabled',
    '[class.lc-expansion-panel--flat]': 'flat()',
  },
})
export class LcExpansionPanel {
  readonly item = inject(CdkAccordionItem);
  private readonly ids = inject(_IdGenerator);
  readonly headerId = this.ids.getId('lc-expansion-header-');
  readonly bodyId = this.ids.getId('lc-expansion-body-');
  /** No raised shadow when open, for panels inside cards. */
  readonly flat = input(false, { transform: booleanAttribute });
  /** Hides the chevron. */
  readonly hideToggle = input(false, { transform: booleanAttribute });

  protected readonly lazyContent = contentChild(LcExpansionPanelContent);
  protected readonly rendered = signal(false);

  constructor() {
    const markRendered = () => this.rendered.set(true);
    this.item.opened.subscribe(markRendered);
    queueMicrotask(() => this.item.expanded && markRendered());
  }

  open(): void {
    this.item.open();
  }

  close(): void {
    this.item.close();
  }

  toggle(): void {
    this.item.toggle();
  }
}

/** Clickable header row of an `lc-expansion-panel`. */
@Component({
  selector: 'lc-expansion-panel-header',
  imports: [LcIcon],
  template: `
    <span class="lc-expansion-panel__header-content">
      <ng-content select="lc-panel-title" />
      <ng-content select="lc-panel-description" />
      <ng-content />
    </span>
    @if (!panel.hideToggle()) {
      <lc-icon class="lc-expansion-panel__chevron" [size]="20">expand_more</lc-icon>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-expansion-panel__header',
    role: 'button',
    '[id]': 'panel.headerId',
    '[attr.tabindex]': 'panel.item.disabled ? -1 : 0',
    '[attr.aria-expanded]': 'panel.item.expanded',
    '[attr.aria-controls]': 'panel.bodyId',
    '[attr.aria-disabled]': 'panel.item.disabled',
    '(click)': 'toggle()',
    '(keydown.enter)': 'toggle($event)',
    '(keydown.space)': 'toggle($event)',
  },
})
export class LcExpansionPanelHeader {
  protected readonly panel = inject(LcExpansionPanel);

  protected toggle(event?: Event): void {
    event?.preventDefault();
    if (!this.panel.item.disabled) this.panel.toggle();
  }
}

export const LC_EXPANSION = [
  LcAccordion,
  LcExpansionPanel,
  LcExpansionPanelHeader,
  LcExpansionPanelContent,
  LcPanelTitle,
  LcPanelDescription,
  LcActionRow,
] as const;
