import { moduleMetadata } from '@storybook/angular-vite';
import { LcButton } from '@xutyxd/lucernario/button';
import {
  LC_EXPANSION,
  LcExpansionPanel,
  LcAccordion,
  LcExpansionPanelHeader,
} from '@xutyxd/lucernario/expansion';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Expansion panel',
  component: LcExpansionPanel,
  subcomponents: { LcAccordion, LcExpansionPanelHeader },
  decorators: [moduleMetadata({ imports: [...LC_EXPANSION, LcButton] })],
  parameters: {
    docs: {
      description: {
        component:
          'Collapsible panels on `@angular/cdk/accordion`. Wrap them in `lc-accordion` so only one is open ' +
          '(or add `multi`). Import `LC_EXPANSION` from `@xutyxd/lucernario/expansion`.',
      },
    },
  },
});

export const Accordion = meta.story({
  render: () => ({
    template: `
      <lc-accordion style="max-width: 560px">
        <lc-expansion-panel expanded>
          <lc-expansion-panel-header>
            <lc-panel-title>Recovery codes</lc-panel-title>
            <lc-panel-description>8 of 10 left</lc-panel-description>
          </lc-expansion-panel-header>
          <p>Store these codes offline. Each one works once.</p>
          <lc-action-row><button lc-button>Regenerate</button></lc-action-row>
        </lc-expansion-panel>
        <lc-expansion-panel>
          <lc-expansion-panel-header>
            <lc-panel-title>Authenticator app</lc-panel-title>
            <lc-panel-description>TOTP · configured</lc-panel-description>
          </lc-expansion-panel-header>
          <ng-template lcExpansionPanelContent><p>Lazy content, rendered on first open.</p></ng-template>
        </lc-expansion-panel>
        <lc-expansion-panel disabled>
          <lc-expansion-panel-header>
            <lc-panel-title>SMS</lc-panel-title>
            <lc-panel-description>Disabled by policy</lc-panel-description>
          </lc-expansion-panel-header>
        </lc-expansion-panel>
      </lc-accordion>`,
  }),
});
