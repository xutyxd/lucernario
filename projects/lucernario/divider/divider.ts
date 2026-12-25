import { booleanAttribute, ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';

/** Fine line between sections. */
@Component({
  selector: 'lc-divider',
  template: '',
  styles: `
    .lc-divider {
      display: block;
      margin: 0;
      border-top: 1px solid var(--lc-outline-variant);
    }
    .lc-divider--strong { border-color: var(--lc-outline); }
    .lc-divider--vertical {
      align-self: stretch;
      border-top: 0;
      border-inline-start: 1px solid var(--lc-outline-variant);
    }
    .lc-divider--vertical.lc-divider--strong { border-color: var(--lc-outline); }
    .lc-divider--inset { margin-inline-start: var(--lc-space-2xl); }
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'separator',
    class: 'lc-divider',
    '[attr.aria-orientation]': 'vertical() ? "vertical" : "horizontal"',
    '[class.lc-divider--vertical]': 'vertical()',
    '[class.lc-divider--inset]': 'inset()',
    '[class.lc-divider--strong]': 'strong()',
  },
})
export class LcDivider {
  readonly vertical = input(false, { transform: booleanAttribute });
  readonly inset = input(false, { transform: booleanAttribute });
  /** Uses `outline` instead of the softer `outline-variant`. */
  readonly strong = input(false, { transform: booleanAttribute });
}
