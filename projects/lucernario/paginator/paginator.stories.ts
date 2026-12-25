import { moduleMetadata } from '@storybook/angular-vite';
import { LcPaginator } from '@xutyxd/lucernario/paginator';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Paginator',
  component: LcPaginator,
  decorators: [moduleMetadata({ imports: [LcPaginator] })],
  parameters: {
    docs: {
      description: {
        component:
          'Page controls. Connect it to `LcTableDataSource.paginator` or listen to `(page)`. ' +
          'Labels come from `LcIntl`. Import from `@xutyxd/lucernario/paginator`.',
      },
    },
  },
});

export const Basic = meta.story({
  render: () => ({
    props: { last: null as unknown },
    template: `
      <lc-paginator [length]="137" [pageSize]="25" [pageSizeOptions]="[10, 25, 50]" showFirstLastButtons
        (page)="last = $event" />
      <p class="lc-code-sm">{{ last ? 'page ' + $any(last).pageIndex + ' · size ' + $any(last).pageSize : 'no event yet' }}</p>`,
  }),
});
