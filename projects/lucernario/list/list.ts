import { CdkListbox, CdkOption } from '@angular/cdk/listbox';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';

const ITEM_TEMPLATE = `
  <ng-content select="[lcListItemIcon], [lcListItemAvatar]" />
  <span class="lc-list-item__content">
    <ng-content select="[lcListItemOverline]" />
    <ng-content select="[lcListItemTitle]" />
    <ng-content select="[lcListItemLine]" />
    <ng-content />
  </span>
  <ng-content select="[lcListItemMeta]" />
`;

/**
 * Plain list of rows.
 *
 *   <lc-list>
 *     <lc-list-item>
 *       <lc-icon lcListItemIcon>key</lc-icon>
 *       <span lcListItemTitle>YubiKey 5C NFC</span>
 *       <span lcListItemLine>Added 2026-11-02</span>
 *       <lc-badge lcListItemMeta color="secondary">Passkey</lc-badge>
 *     </lc-list-item>
 *   </lc-list>
 */
@Component({
  selector: 'lc-list',
  exportAs: 'lcList',
  template: '<ng-content />',
  styleUrl: 'list.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'lc-list', role: 'list', '[class.lc-list--dense]': 'dense()' },
})
export class LcList {
  readonly dense = input(false, { transform: booleanAttribute });
}

/** Navigation list: items are links or buttons. Wrap it in `<nav>` or give it an aria-label. */
@Component({
  selector: 'lc-nav-list',
  exportAs: 'lcNavList',
  template: '<ng-content />',
  styleUrl: 'list.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'lc-list lc-nav-list', '[class.lc-list--dense]': 'dense()' },
})
export class LcNavList {
  readonly dense = input(false, { transform: booleanAttribute });
}

@Component({
  selector: 'lc-list-item, a[lc-list-item], button[lc-list-item]',
  exportAs: 'lcListItem',
  template: ITEM_TEMPLATE,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lc-list-item',
    '[attr.role]': 'interactive ? null : "listitem"',
    '[class.lc-list-item--interactive]': 'interactive',
    '[class.lc-list-item--activated]': 'activated()',
    '[class.lc-list-item--disabled]': 'disabled()',
    '[attr.aria-current]': 'activated() ? "page" : null',
    '[attr.aria-disabled]': 'disabled() || null',
  },
})
export class LcListItem {
  /** Links and buttons are interactive rows; plain items are list items. */
  protected readonly interactive = ['A', 'BUTTON'].includes(
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName,
  );
  /** Marks the current page in a nav list. */
  readonly activated = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
}

@Directive({ selector: '[lcListItemIcon]', host: { class: 'lc-list-item__icon' } })
export class LcListItemIcon {}

@Directive({ selector: '[lcListItemAvatar]', host: { class: 'lc-list-item__avatar' } })
export class LcListItemAvatar {}

@Directive({ selector: '[lcListItemTitle]', host: { class: 'lc-list-item__title' } })
export class LcListItemTitle {}

@Directive({ selector: '[lcListItemLine]', host: { class: 'lc-list-item__line' } })
export class LcListItemLine {}

@Directive({ selector: '[lcListItemOverline]', host: { class: 'lc-list-item__overline' } })
export class LcListItemOverline {}

@Directive({ selector: '[lcListItemMeta]', host: { class: 'lc-list-item__meta' } })
export class LcListItemMeta {}

/** Heading between list groups. */
@Directive({ selector: '[lcSubheader]', host: { class: 'lc-list-subheader', role: 'presentation' } })
export class LcListSubheader {}

/**
 * Keyboard-navigable list of selectable options, built on `@angular/cdk/listbox`.
 * Works with forms (`formControlName`, `ngModel`) or `[(value)]`; the value is always an array.
 *
 *   <lc-selection-list multiple formControlName="scopes" aria-label="Scopes">
 *     <lc-list-option value="read">Read identities</lc-list-option>
 *   </lc-selection-list>
 */
@Component({
  selector: 'lc-selection-list',
  exportAs: 'lcSelectionList',
  template: '<ng-content />',
  styleUrl: 'list.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: CdkListbox,
      inputs: [
        'cdkListboxValue: value',
        'cdkListboxMultiple: multiple',
        'cdkListboxDisabled: disabled',
        'cdkListboxCompareWith: compareWith',
        'cdkListboxOrientation: orientation',
      ],
      outputs: ['cdkListboxValueChange: valueChange'],
    },
  ],
  host: {
    class: 'lc-list lc-selection-list',
    '[class.lc-selection-list--multiple]': 'listbox.multiple',
    '[class.lc-list--dense]': 'dense()',
  },
})
export class LcSelectionList<T = unknown> {
  readonly listbox = inject<CdkListbox<T>>(CdkListbox);
  readonly dense = input(false, { transform: booleanAttribute });
}

/** Option of an `lc-selection-list`: shows a check box (multiple) or a dot (single). */
@Component({
  selector: 'lc-list-option',
  exportAs: 'lcListOption',
  template: `
    <span class="lc-list-option__control" aria-hidden="true"></span>
    ${ITEM_TEMPLATE}
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: CdkOption,
      inputs: ['cdkOption: value', 'cdkOptionDisabled: disabled', 'cdkOptionTypeaheadLabel: typeaheadLabel'],
    },
  ],
  host: { class: 'lc-list-item lc-list-item--interactive lc-list-option' },
})
export class LcListOption<T = unknown> {
  readonly option = inject<CdkOption<T>>(CdkOption);
}

export const LC_LIST = [
  LcList,
  LcNavList,
  LcListItem,
  LcListItemIcon,
  LcListItemAvatar,
  LcListItemTitle,
  LcListItemLine,
  LcListItemOverline,
  LcListItemMeta,
  LcListSubheader,
  LcSelectionList,
  LcListOption,
] as const;
