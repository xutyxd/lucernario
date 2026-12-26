import { _IdGenerator, AriaDescriber } from '@angular/cdk/a11y';
import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  effect,
  ElementRef,
  inject,
  input,
  OnDestroy,
  Renderer2,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass } from '@xutyxd/lucernario/core';

/** Small point of light for a state. `off` renders it unlit. */
@Component({
  selector: 'lc-dot',
  template: '',
  styleUrl: 'badge.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class]': '"lc-dot " + (color() === "off" ? "lc-dot--off" : colorClass())',
  },
})
export class LcDot {
  readonly color = input<LcColor | 'off'>('primary');
  protected readonly colorClass = computed(() => lcColorClass(this.color() as LcColor));
}

/**
 * Status pill with a dot.
 *
 *   <lc-badge color="tertiary">Expires soon</lc-badge>
 */
@Component({
  selector: 'lc-badge',
  exportAs: 'lcBadge',
  imports: [LcDot],
  template: `
    @if (dot()) {
      <lc-dot [color]="color()" />
    }
    <span class="lc-badge__label"><ng-content /></span>
  `,
  styleUrl: 'badge.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"lc-badge " + colorClass()',
  },
})
export class LcBadge {
  readonly color = input<LcColor>('primary');
  /** Shows the dot. */
  readonly dot = input(true, { transform: booleanAttribute });
  protected readonly colorClass = computed(() => lcColorClass(this.color()));
}

/** Loads the badge styles for the `lcBadge` directive, which has no template of its own. */
@Component({
  template: '',
  styleUrl: 'badge.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Without it Angular takes every style loader for the same component, and only loads the first
  host: { 'lc-badge-styles': '' },
})
export class LcBadgeStyles {}

export type LcBadgePosition = 'above after' | 'above before' | 'below after' | 'below before';

/**
 * Count or dot attached to the corner of an element.
 *
 *   <button lc-icon-button aria-label="Alerts" [lcBadge]="3"><lc-icon>notifications</lc-icon></button>
 *   <lc-icon lcBadge lcBadgeColor="primary">devices</lc-icon>   (empty content → dot)
 */
@Directive({
  selector: '[lcBadge]',
  exportAs: 'lcBadgeDirective',
  host: { class: 'lc-badge-host' },
})
export class LcBadgeDirective implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private readonly describer = inject(AriaDescriber);
  private readonly element: HTMLElement = this.renderer.createElement('span');
  private describedBy = '';

  readonly content = input<string | number | null | undefined>(undefined, { alias: 'lcBadge' });
  readonly color = input<LcColor>('error', { alias: 'lcBadgeColor' });
  readonly position = input<LcBadgePosition>('above after', { alias: 'lcBadgePosition' });
  readonly hidden = input(false, { alias: 'lcBadgeHidden', transform: booleanAttribute });
  /** Text announced to assistive technology, e.g. "3 unread alerts". */
  readonly description = input('', { alias: 'lcBadgeDescription' });

  constructor() {
    inject(_CdkPrivateStyleLoader).load(LcBadgeStyles);
    this.element.id = inject(_IdGenerator).getId('lc-badge-content-');
    this.element.setAttribute('aria-hidden', 'true');
    this.renderer.appendChild(this.host.nativeElement, this.element);

    effect(() => {
      const content = this.content();
      const text = content == null ? '' : String(content).trim();
      const [vertical, horizontal] = this.position().split(' ');
      this.element.textContent = text;
      this.element.className = [
        'lc-badge-indicator',
        lcColorClass(this.color()),
        `lc-badge-indicator--${vertical}`,
        `lc-badge-indicator--${horizontal}`,
        text ? '' : 'lc-badge-indicator--dot',
        this.hidden() ? 'lc-badge-indicator--hidden' : '',
      ].join(' ');
    });

    effect(() => {
      const description = this.description();
      if (this.describedBy) this.describer.removeDescription(this.host.nativeElement, this.describedBy);
      this.describedBy = description;
      if (description) this.describer.describe(this.host.nativeElement, description);
    });
  }

  ngOnDestroy(): void {
    if (this.describedBy) this.describer.removeDescription(this.host.nativeElement, this.describedBy);
    this.element.remove();
  }
}
