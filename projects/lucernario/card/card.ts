import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass } from '@xutyxd/lucernario/core';

/**
 * - `raised`: translucent sheet with a lit top edge (default).
 * - `inset`: shallow hollow, for content inside another card.
 * - `outlined`: only a fine line, no sheet.
 */
export type LcCardAppearance = 'raised' | 'inset' | 'outlined';

/**
 * Cartridge card.
 *
 *   <lc-card>
 *     <lc-card-header><lc-dot /> Uploads <span lcCardMeta>3 files</span></lc-card-header>
 *     <lc-card-content>
 *       <h2 lcCardTitle>Summer in Naoshima</h2>
 *       <p lcCardSubtitle>…</p>
 *     </lc-card-content>
 *     <lc-card-actions align="end"><button lc-button>Rotate Seed</button></lc-card-actions>
 *   </lc-card>
 */
@Component({
  selector: 'lc-card, a[lc-card], button[lc-card]',
  exportAs: 'lcCard',
  template: '<ng-content />',
  styleUrl: 'card.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"lc-card lc-card--" + appearance()',
    '[class.lc-card--interactive]': 'interactive()',
  },
})
export class LcCard {
  readonly appearance = input<LcCardAppearance>('raised');
  /** Hover, focus and press feedback for clickable cards. Implied on `a` and `button` hosts. */
  readonly interactive = input(false, { transform: booleanAttribute });
}

/** First line of a card. With a color, light of that color comes in from the top edge. */
@Component({
  selector: 'lc-card-header',
  template: '<ng-content />',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'classes()' },
})
export class LcCardHeader {
  readonly color = input<LcColor | null>(null);
  protected readonly classes = computed(() => {
    const color = this.color();
    return `lc-card-header ${color ? `lc-card-header--colored ${lcColorClass(color)}` : ''}`;
  });
}

/** Main body of a card. */
@Directive({ selector: 'lc-card-content', host: { class: 'lc-card-content' } })
export class LcCardContent {}

/** Bottom strip with the card actions. */
@Directive({
  selector: 'lc-card-actions',
  host: { '[class]': '"lc-card-actions lc-card-actions--" + align()' },
})
export class LcCardActions {
  readonly align = input<'start' | 'end' | 'between'>('end');
}

/** Headline of a card. */
@Directive({ selector: '[lcCardTitle], lc-card-title', host: { class: 'lc-card-title' } })
export class LcCardTitle {}

/** Supporting text under the title. */
@Directive({ selector: '[lcCardSubtitle], lc-card-subtitle', host: { class: 'lc-card-subtitle' } })
export class LcCardSubtitle {}

/** Right-aligned metadata inside a card header (`SLOT A`, `TTL 14:52`). */
@Directive({ selector: '[lcCardMeta]', host: { class: 'lc-card-meta' } })
export class LcCardMeta {}

export const LC_CARD = [
  LcCard,
  LcCardHeader,
  LcCardContent,
  LcCardActions,
  LcCardTitle,
  LcCardSubtitle,
  LcCardMeta,
] as const;
