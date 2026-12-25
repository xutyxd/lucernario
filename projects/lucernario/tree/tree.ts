import {
  CDK_TREE_NODE_OUTLET_NODE,
  CdkNestedTreeNode,
  CdkTree,
  CdkTreeNode,
  CdkTreeNodeDef,
  CdkTreeNodeOutlet,
  CdkTreeNodePadding,
  CdkTreeNodeToggle,
} from '@angular/cdk/tree';
import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  inject,
  Input,
  numberAttribute,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';

/** Where the children of a nested node render: `<div lcTreeNodeOutlet></div>`. */
@Directive({
  selector: '[lcTreeNodeOutlet]',
  providers: [{ provide: CdkTreeNodeOutlet, useExisting: LcTreeNodeOutlet }],
})
export class LcTreeNodeOutlet implements CdkTreeNodeOutlet {
  readonly viewContainer = inject(ViewContainerRef);
  readonly _node = inject(CDK_TREE_NODE_OUTLET_NODE, { optional: true });
}

/**
 * Hierarchical list, built on `@angular/cdk/tree` with the same API as `mat-tree`.
 *
 *   <lc-tree [dataSource]="nodes" [childrenAccessor]="children">
 *     <lc-tree-node *lcTreeNodeDef="let node" lcTreeNodePadding>{{ node.name }}</lc-tree-node>
 *     <lc-tree-node *lcTreeNodeDef="let node; when: hasChildren" lcTreeNodePadding isExpandable>
 *       <button lc-icon-button="text" size="sm" lcTreeNodeToggle [attr.aria-label]="'Toggle ' + node.name">
 *         <lc-icon class="lc-tree-chevron">chevron_right</lc-icon>
 *       </button>
 *       {{ node.name }}
 *     </lc-tree-node>
 *   </lc-tree>
 */
@Component({
  selector: 'lc-tree',
  exportAs: 'lcTree',
  imports: [LcTreeNodeOutlet],
  template: '<ng-container lcTreeNodeOutlet />',
  styleUrl: 'tree.scss',
  encapsulation: ViewEncapsulation.None,
  // The CDK tree drives its own rendering.
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [{ provide: CdkTree, useExisting: LcTree }],
  host: { class: 'lc-tree' },
})
export class LcTree<T, K = T> extends CdkTree<T, K> {
  @ViewChild(LcTreeNodeOutlet, { static: true }) override _nodeOutlet: LcTreeNodeOutlet = undefined!;
}

/** Template for a kind of node: `*lcTreeNodeDef="let node; when: isFolder"`. */
@Directive({
  selector: '[lcTreeNodeDef]',
  providers: [{ provide: CdkTreeNodeDef, useExisting: LcTreeNodeDef }],
  inputs: [{ name: 'when', alias: 'lcTreeNodeDefWhen' }],
})
export class LcTreeNodeDef<T> extends CdkTreeNodeDef<T> {
  @Input('lcTreeNode') data: T = undefined!;
}

/** A row of the tree. */
@Directive({
  selector: 'lc-tree-node',
  exportAs: 'lcTreeNode',
  providers: [{ provide: CdkTreeNode, useExisting: LcTreeNode }],
  outputs: ['activation', 'expandedChange'],
  host: {
    class: 'lc-tree-node',
    '[class.lc-tree-node--expanded]': 'isExpanded',
    '[class.lc-tree-node--disabled]': 'isDisabled',
  },
})
export class LcTreeNode<T, K = T> extends CdkTreeNode<T, K> {
  @Input({ transform: (v: unknown) => v === '' || !!v })
  get disabled(): boolean {
    return this.isDisabled;
  }
  set disabled(value: boolean) {
    this.isDisabled = value;
  }
}

/** A node that renders its children inside `lcTreeNodeOutlet`. */
@Directive({
  selector: 'lc-nested-tree-node',
  exportAs: 'lcNestedTreeNode',
  providers: [
    { provide: CdkNestedTreeNode, useExisting: LcNestedTreeNode },
    { provide: CdkTreeNode, useExisting: LcNestedTreeNode },
    { provide: CDK_TREE_NODE_OUTLET_NODE, useExisting: LcNestedTreeNode },
  ],
  outputs: ['activation', 'expandedChange'],
  host: {
    class: 'lc-tree-node lc-nested-tree-node',
    '[class.lc-tree-node--expanded]': 'isExpanded',
  },
})
export class LcNestedTreeNode<T, K = T> extends CdkNestedTreeNode<T, K> {
  @Input('lcNestedTreeNode') node: T = undefined!;
}

/** Indents a flat node by its level. */
@Directive({
  selector: '[lcTreeNodePadding]',
  providers: [{ provide: CdkTreeNodePadding, useExisting: LcTreeNodePadding }],
})
export class LcTreeNodePadding<T, K = T> extends CdkTreeNodePadding<T, K> {
  @Input({ alias: 'lcTreeNodePadding', transform: numberAttribute })
  override get level(): number {
    return this._level;
  }
  override set level(value: number) {
    this._setLevelInput(value);
  }

  @Input('lcTreeNodePaddingIndent')
  override get indent(): number | string {
    return this._indent;
  }
  override set indent(indent: number | string) {
    this._setIndentInput(indent);
  }
}

/** Expands or collapses its node on click. */
@Directive({
  selector: '[lcTreeNodeToggle]',
  providers: [{ provide: CdkTreeNodeToggle, useExisting: LcTreeNodeToggle }],
  inputs: [{ name: 'recursive', alias: 'lcTreeNodeToggleRecursive' }],
  host: { class: 'lc-tree-node-toggle' },
})
export class LcTreeNodeToggle<T, K = T> extends CdkTreeNodeToggle<T, K> {}

export const LC_TREE = [
  LcTree,
  LcTreeNode,
  LcNestedTreeNode,
  LcTreeNodeDef,
  LcTreeNodePadding,
  LcTreeNodeToggle,
  LcTreeNodeOutlet,
] as const;
