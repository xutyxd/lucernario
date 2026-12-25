import { moduleMetadata } from '@storybook/angular-vite';
import { LC_HUES } from '@xutyxd/lucernario/core';
import { LcTag, LcTagSet } from '@xutyxd/lucernario/tag';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Tag',
  component: LcTag,
  subcomponents: { LcTagSet },
  decorators: [moduleMetadata({ imports: [LcTag, LcTagSet] })],
  argTypes: {
    hue: { control: 'select', options: [...LC_HUES] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  args: { hue: 'sky', size: 'md', removable: true },
  parameters: {
    docs: {
      description: {
        component:
          'Names something people classify. The hue is content and means nothing to the interface: for states use ' +
          '`lc-badge`. `lcHueOf(text)` gives a stable hue to a new tag. Import from `@xutyxd/lucernario/tag`.',
      },
    },
  },
});

export const Playground = meta.story({
  render: (args) => ({
    props: args,
    template: `<lc-tag [hue]="hue" [size]="size" [removable]="removable">photo</lc-tag>`,
  }),
});

export const Hues = meta.story({
  render: () => ({
    props: { hues: LC_HUES },
    template: `
      <div class="lc-story-stack">
        <lc-tag-set>@for (hue of hues; track hue) { <lc-tag [hue]="hue">{{ hue }}</lc-tag> }</lc-tag-set>
        <lc-tag-set>@for (hue of hues; track hue) { <lc-tag size="sm" [hue]="hue">{{ hue }}</lc-tag> }</lc-tag-set>
      </div>`,
  }),
});

export const Filter = meta.story({
  render: () => ({
    props: { on: { photo: true } as Record<string, boolean> },
    template: `
      <lc-tag-set role="group" aria-label="Filter by tag">
        <button lc-tag hue="sky" [selected]="!!on['photo']" (click)="on['photo'] = !on['photo']">photo</button>
        <button lc-tag hue="water" [selected]="!!on['travel']" (click)="on['travel'] = !on['travel']">travel</button>
        <button lc-tag hue="honey" [selected]="!!on['2026']" (click)="on['2026'] = !on['2026']">2026</button>
        <button lc-tag hue="mist" disabled>work</button>
      </lc-tag-set>`,
  }),
});
