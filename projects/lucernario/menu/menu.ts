import {
  CdkContextMenuTrigger,
  CdkMenu,
  CdkMenuGroup,
  CdkMenuItem,
  CdkMenuItemCheckbox,
  CdkMenuItemRadio,
  CdkMenuTrigger,
} from '@angular/cdk/menu';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Directive,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { LcColor, lcColorClass } from '@xutyxd/lucernario/core';
import { LcIcon } from '@xutyxd/lucernario/icon';

/**
 * Menu panel, built on `@angular/cdk/menu`. Declare it inside an `ng-template` and open it with
 * `lcMenuTriggerFor` (or `lcContextMenuTriggerFor`).
 *
 *   <button lc-button [lcMenuTriggerFor]="actions">Actions</button>
 *   <ng-template #actions>
 *     <lc-menu>
 *       <button lc-menu-item><lc-icon>edit</lc-icon> Rename</button>
 *       <button lc-menu-item [lcMenuTriggerFor]="more">More</button>
 *       <lc-divider />
 *       <button lc-menu-item color="error"><lc-icon>logout</lc-icon> Revoke</button>
 *     </lc-menu>
 *   </ng-template>
 */
@Component({
  selector: 'lc-menu',
  exportAs: 'lcMenu',
  template: '<ng-content />',
  styleUrl: 'menu.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [{ directive: CdkMenu, outputs: ['closed'] }],
  host: { class: 'lc-menu' },
})
export class LcMenu {}

/** Menu entry. Add `[lcMenuTriggerFor]` to open a submenu. */
@Component({
  selector: 'button[lc-menu-item], a[lc-menu-item]',
  exportAs: 'lcMenuItem',
  imports: [LcIcon],
  template: `
    <ng-content select="lc-icon" />
    <span class="lc-menu-item__label"><ng-content /></span>
    <ng-content select="[lcMenuItemMeta]" />
    @if (trigger) {
      <lc-icon class="lc-menu-item__submenu" [size]="18">chevron_right</lc-icon>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: CdkMenuItem,
      inputs: ['cdkMenuItemDisabled: disabled', 'cdkMenuitemTypeaheadLabel: typeaheadLabel'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: { '[class]': 'classes()' },
})
export class LcMenuItem {
  protected readonly trigger = inject(CdkMenuTrigger, { self: true, optional: true });
  readonly color = input<LcColor | null>(null);
  protected readonly classes = computed(
    () => `lc-menu-item ${this.color() ? 'lc-menu-item--colored ' + lcColorClass(this.color()) : ''}`,
  );
}

/** Menu entry with a check mark. */
@Component({
  selector: 'button[lc-menu-item-checkbox]',
  exportAs: 'lcMenuItemCheckbox',
  template: `
    <span class="lc-menu-item__check" aria-hidden="true"></span>
    <span class="lc-menu-item__label"><ng-content /></span>
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: CdkMenuItemCheckbox,
      inputs: ['cdkMenuItemChecked: checked', 'cdkMenuItemDisabled: disabled'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: { class: 'lc-menu-item lc-menu-item--checkbox' },
})
export class LcMenuItemCheckbox {}

/** Menu entry that is one choice of an `lcMenuGroup`. */
@Component({
  selector: 'button[lc-menu-item-radio]',
  exportAs: 'lcMenuItemRadio',
  template: `
    <span class="lc-menu-item__dot" aria-hidden="true"></span>
    <span class="lc-menu-item__label"><ng-content /></span>
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: CdkMenuItemRadio,
      inputs: ['cdkMenuItemChecked: checked', 'cdkMenuItemDisabled: disabled'],
      outputs: ['cdkMenuItemTriggered: triggered'],
    },
  ],
  host: { class: 'lc-menu-item lc-menu-item--radio' },
})
export class LcMenuItemRadio {}

/** Groups radio items; only one of them can be checked. */
@Directive({
  selector: '[lcMenuGroup]',
  hostDirectives: [CdkMenuGroup],
  host: { class: 'lc-menu-group' },
})
export class LcMenuGroup {}

/** Heading inside a menu. */
@Directive({ selector: '[lcMenuHeader]', host: { class: 'lc-menu-header', role: 'presentation' } })
export class LcMenuHeader {}

/** Opens a menu on click or keyboard. */
@Directive({
  selector: '[lcMenuTriggerFor]',
  exportAs: 'lcMenuTrigger',
  hostDirectives: [
    {
      directive: CdkMenuTrigger,
      inputs: [
        'cdkMenuTriggerFor: lcMenuTriggerFor',
        'cdkMenuPosition: lcMenuPosition',
        'cdkMenuTriggerData: lcMenuTriggerData',
      ],
      outputs: ['cdkMenuOpened: lcMenuOpened', 'cdkMenuClosed: lcMenuClosed'],
    },
  ],
})
export class LcMenuTrigger {
  readonly trigger = inject(CdkMenuTrigger);
}

/** Opens a menu on right click, at the pointer. */
@Directive({
  selector: '[lcContextMenuTriggerFor]',
  exportAs: 'lcContextMenuTrigger',
  hostDirectives: [
    {
      directive: CdkContextMenuTrigger,
      inputs: [
        'cdkContextMenuTriggerFor: lcContextMenuTriggerFor',
        'cdkContextMenuTriggerData: lcContextMenuTriggerData',
        'cdkContextMenuDisabled: lcContextMenuDisabled',
      ],
      outputs: ['cdkContextMenuOpened: lcContextMenuOpened', 'cdkContextMenuClosed: lcContextMenuClosed'],
    },
  ],
})
export class LcContextMenuTrigger {}

export const LC_MENU = [
  LcMenu,
  LcMenuItem,
  LcMenuItemCheckbox,
  LcMenuItemRadio,
  LcMenuGroup,
  LcMenuHeader,
  LcMenuTrigger,
  LcContextMenuTrigger,
] as const;
