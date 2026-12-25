import { ChangeDetectionStrategy, Component, Directive, input, ViewEncapsulation } from '@angular/core';

/**
 * Hardware top bar.
 *
 *   <lc-toolbar>
 *     <span lcToolbarBrand>Vitral</span>
 *     <span class="lc-caption">Beta</span>
 *     <span lcToolbarSpacer></span>
 *     <button lc-button size="sm">Sign out</button>
 *   </lc-toolbar>
 */
@Component({
  selector: 'lc-toolbar',
  exportAs: 'lcToolbar',
  template: `
    <div class="lc-toolbar__inner"><ng-content /></div>
    <ng-content select="lc-toolbar-row" />
  `,
  styleUrl: 'toolbar.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-toolbar',
    '[class.lc-toolbar--footer]': 'position() === "bottom"',
    '[style.--lc-toolbar-max-width]': 'maxWidth()',
  },
})
export class LcToolbar {
  /** `bottom` draws the seam on top, for console footers. */
  readonly position = input<'top' | 'bottom'>('top');
  /** Max width of the centered content, e.g. `1040px`. `none` spans the full width. */
  readonly maxWidth = input('none');
}

/** Additional row inside a toolbar. */
@Directive({ selector: 'lc-toolbar-row', host: { class: 'lc-toolbar__inner lc-toolbar-row' } })
export class LcToolbarRow {}

/** Pushes the following items to the end. */
@Directive({ selector: '[lcToolbarSpacer]', host: { class: 'lc-toolbar-spacer' } })
export class LcToolbarSpacer {}

/** Product name set in the display face. */
@Directive({ selector: '[lcToolbarBrand]', host: { class: 'lc-toolbar-brand' } })
export class LcToolbarBrand {}

export const LC_TOOLBAR = [LcToolbar, LcToolbarRow, LcToolbarSpacer, LcToolbarBrand] as const;
