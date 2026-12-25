import { moduleMetadata } from '@storybook/angular-vite';
import { LcIconButton } from '@xutyxd/lucernario/button';
import { LcIcon } from '@xutyxd/lucernario/icon';
import {
  LC_TREE,
  LcTree,
  LcTreeNode,
  LcTreeNodePadding,
  LcTreeNodeToggle,
} from '@xutyxd/lucernario/tree';
import preview from '../.storybook/preview';

interface Node {
  name: string;
  icon: string;
  children?: Node[];
}

const ORG: Node[] = [
  {
    name: 'Travel',
    icon: 'domain',
    children: [
      {
        name: 'Japan 2026',
        icon: 'folder',
        children: [
          { name: 'Naoshima', icon: 'public' },
          { name: 'Kyoto', icon: 'api' },
        ],
      },
      { name: 'Portugal', icon: 'folder', children: [{ name: 'Lisbon', icon: 'public' }] },
      { name: 'README', icon: 'description' },
    ],
  },
];

const meta = preview.meta({
  title: 'Components/Tree',
  component: LcTree,
  subcomponents: { LcTreeNode, LcTreeNodePadding, LcTreeNodeToggle },
  decorators: [moduleMetadata({ imports: [...LC_TREE, LcIconButton, LcIcon] })],
  parameters: {
    docs: {
      description: {
        component:
          'Hierarchy on `@angular/cdk/tree` with the `mat-tree` API (`childrenAccessor` or `levelAccessor`). ' +
          'Arrow keys move and expand. Import `LC_TREE` from `@xutyxd/lucernario/tree`.',
      },
    },
  },
});

export const Flat = meta.story({
  render: () => ({
    props: {
      data: ORG,
      children: (n: Node) => n.children ?? [],
      hasChildren: (_: number, n: Node) => !!n.children?.length,
    },
    template: `
      <lc-tree [dataSource]="data" [childrenAccessor]="children" style="max-width: 360px">
        <lc-tree-node *lcTreeNodeDef="let node" lcTreeNodePadding>
          <lc-icon>{{ node.icon }}</lc-icon> {{ node.name }}
        </lc-tree-node>
        <lc-tree-node *lcTreeNodeDef="let node; when: hasChildren" lcTreeNodePadding [isExpandable]="true">
          <button lc-icon-button="text" size="sm" lcTreeNodeToggle [attr.aria-label]="'Toggle ' + node.name">
            <lc-icon class="lc-tree-chevron">chevron_right</lc-icon>
          </button>
          <lc-icon>{{ node.icon }}</lc-icon> {{ node.name }}
        </lc-tree-node>
      </lc-tree>`,
  }),
});
