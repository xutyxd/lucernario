import { moduleMetadata } from '@storybook/angular-vite';
import { LcBadge, LcBadgeDirective, LcDot } from '@xutyxd/lucernario/badge';
import { LcIconButton } from '@xutyxd/lucernario/button';
import { LcIcon } from '@xutyxd/lucernario/icon';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Badge & dot',
  component: LcBadge,
  subcomponents: { LcDot, LcBadgeDirective },
  decorators: [moduleMetadata({ imports: [LcBadge, LcDot, LcBadgeDirective, LcIconButton, LcIcon] })],
  parameters: {
    docs: {
      description: {
        component:
          '`lc-badge` is a status pill with a dot, `lc-dot` a lone indicator and `[lcBadge]` a count ' +
          'or dot on another element. Import from `@xutyxd/lucernario/badge`.',
      },
    },
  },
});

export const StatusPills = meta.story({
  name: 'Status pills',
  render: () => ({
    template: `
      <div class="lc-story-row">
        <lc-badge color="primary">Current</lc-badge>
        <lc-badge color="secondary">Passkey</lc-badge>
        <lc-badge color="tertiary">Expires in 2h</lc-badge>
        <lc-badge color="error">Revoked</lc-badge>
        <lc-badge color="neutral">Idle</lc-badge>
        <lc-badge color="neutral" [dot]="false">No dot</lc-badge>
      </div>`,
  }),
});

export const Dots = meta.story({
  name: 'Dots',
  render: () => ({
    template: `
      <div class="lc-story-row">
        <lc-dot color="primary" /> <lc-dot color="secondary" /> <lc-dot color="tertiary" />
        <lc-dot color="error" /> <lc-dot color="off" />
      </div>`,
  }),
});

export const CountBadges = meta.story({
  name: 'Count badges',
  render: () => ({
    template: `
      <div class="lc-story-row">
        <button lc-icon-button aria-label="Notifications" lcBadge="3" lcBadgeDescription="3 unread alerts">
          <lc-icon>notifications</lc-icon>
        </button>
        <button lc-icon-button aria-label="Sessions" lcBadge="12" lcBadgeColor="secondary">
          <lc-icon>devices</lc-icon>
        </button>
        <button lc-icon-button aria-label="Mail" lcBadge lcBadgeColor="primary" lcBadgeDescription="New mail">
          <lc-icon>mail</lc-icon>
        </button>
      </div>`,
  }),
});
