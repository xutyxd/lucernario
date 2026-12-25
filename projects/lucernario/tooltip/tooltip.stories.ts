import { moduleMetadata } from '@storybook/angular-vite';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LcTooltip } from '@xutyxd/lucernario/tooltip';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Tooltip',
  component: LcTooltip,
  decorators: [moduleMetadata({ imports: [LcTooltip, LcButton, LcIconButton, LcIcon] })],
  parameters: {
    docs: {
      description: {
        component:
          'Short label on hover and keyboard focus, also set as the accessible description. ' +
          'Escape hides it. Import from `@xutyxd/lucernario/tooltip`.',
      },
    },
  },
});

export const Positions = meta.story({
  render: () => ({
    template: `
      <div class="lc-story-row" style="padding: 48px">
        @for (p of ['above', 'below', 'before', 'after']; track p) {
          <button lc-button [lcTooltip]="'Tooltip ' + p" [lcTooltipPosition]="$any(p)">{{ p }}</button>
        }
        <button lc-icon-button aria-label="Copy session id" lcTooltip="Copy to clipboard">
          <lc-icon>content_copy</lc-icon>
        </button>
      </div>`,
  }),
});
