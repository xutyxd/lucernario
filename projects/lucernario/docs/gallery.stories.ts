import { ChangeDetectionStrategy, Component, input, ViewEncapsulation } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LcAlert } from '@xutyxd/lucernario/alert';
import { LcBadge, LcBadgeDirective, LcDot } from '@xutyxd/lucernario/badge';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LC_BUTTON_TOGGLE } from '@xutyxd/lucernario/button-toggle';
import { LC_CARD } from '@xutyxd/lucernario/card';
import { LcCheckbox } from '@xutyxd/lucernario/checkbox';
import { LC_CHIPS } from '@xutyxd/lucernario/chips';
import { LcCopyButton } from '@xutyxd/lucernario/clipboard';
import { LcOption } from '@xutyxd/lucernario/core';
import { LcCalendar } from '@xutyxd/lucernario/datepicker';
import { LcDivider } from '@xutyxd/lucernario/divider';
import { LcDropzone } from '@xutyxd/lucernario/dropzone';
import { LC_EXPANSION } from '@xutyxd/lucernario/expansion';
import { LcSheets } from '@xutyxd/lucernario/folder';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LcInput, LcPasswordToggle } from '@xutyxd/lucernario/input';
import { LC_LIST } from '@xutyxd/lucernario/list';
import { LC_MENU } from '@xutyxd/lucernario/menu';
import { LcMeter } from '@xutyxd/lucernario/meter';
import { LcOtpInput } from '@xutyxd/lucernario/otp-input';
import { LcPaginator } from '@xutyxd/lucernario/paginator';
import { LcParts } from '@xutyxd/lucernario/parts';
import { LcProgressBar } from '@xutyxd/lucernario/progress-bar';
import { LcProgressSpinner } from '@xutyxd/lucernario/progress-spinner';
import { LC_RADIO } from '@xutyxd/lucernario/radio';
import { LcSelect } from '@xutyxd/lucernario/select';
import { LC_SIDENAV } from '@xutyxd/lucernario/sidenav';
import { LcSlideToggle } from '@xutyxd/lucernario/slide-toggle';
import { LcSlider } from '@xutyxd/lucernario/slider';
import { LC_STEPPER } from '@xutyxd/lucernario/stepper';
import { LC_TABLE } from '@xutyxd/lucernario/table';
import { LC_TABS } from '@xutyxd/lucernario/tabs';
import { LcTag, LcTagSet } from '@xutyxd/lucernario/tag';
import { LC_TOOLBAR } from '@xutyxd/lucernario/toolbar';
import { LC_TREE } from '@xutyxd/lucernario/tree';
import preview from '../.storybook/preview';

/** One component of the gallery: a live, inert preview that links to its docs page. */
@Component({
  selector: 'gallery-item',
  imports: [...LC_CARD],
  template: `
    <lc-card interactive class="gallery-item">
      <div class="gallery-item__preview" inert><ng-content /></div>
      <lc-card-content>
        <h3 lcCardTitle><a [href]="'./?path=/' + (path() || 'docs/components-' + page() + '--docs')" target="_top">{{ name() }}</a></h3>
        <p lcCardSubtitle>{{ text() }}</p>
      </lc-card-content>
    </lc-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class GalleryItem {
  readonly name = input.required<string>();
  readonly text = input.required<string>();
  /** Docs page, as in `components-{page}--docs`. */
  readonly page = input('');
  /** Full Storybook path, to link to a single story instead. */
  readonly path = input('');
}

/** Tooltips only exist while hovering, so the gallery renders the panel itself. */
@Component({
  selector: 'gallery-tooltip',
  template: `<div class="lc-tooltip">Copy to clipboard</div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Pulls in the tooltip styles.
  styleUrl: '../tooltip/tooltip.scss',
  encapsulation: ViewEncapsulation.None,
})
class GalleryTooltip {}

interface TreeItem {
  name: string;
  icon: string;
  level: number;
}

@Component({
  selector: 'component-gallery',
  imports: [
    ReactiveFormsModule, GalleryItem, GalleryTooltip, LcAlert, LcBadge, LcBadgeDirective, LcDot, LcButton, LcIconButton,
    ...LC_BUTTON_TOGGLE, ...LC_CARD, LcCheckbox, ...LC_CHIPS, LcCopyButton, LcOption, LcCalendar, LcDivider,
    ...LC_EXPANSION, ...LC_FORM_FIELD_DIRECTIVES, LcIcon, LcInput, LcPasswordToggle, ...LC_LIST, ...LC_MENU,
    LcMeter, LcOtpInput, LcPaginator, LcProgressBar, LcProgressSpinner, ...LC_RADIO, LcSelect, ...LC_SIDENAV,
    LcSlideToggle, LcSlider, ...LC_STEPPER, ...LC_TABLE, ...LC_TABS, ...LC_TOOLBAR, ...LC_TREE,
    LcDropzone, LcParts, LcSheets, LcTag, LcTagSet,
  ],
  templateUrl: './gallery.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ComponentGallery {
  readonly done = Array.from({ length: 74 }, (_, i) => i).filter((i) => i < 50 || i % 3);
  readonly active = [51, 57, 63, 76, 78];
  readonly date = new Date(2026, 5, 21);
  readonly code = new FormControl('2026');
  readonly rows = [
    { id: 'ses_9f42', device: 'Tokyo' },
    { id: 'ses_8c19', device: 'Osaka' },
  ];
  readonly tree: TreeItem[] = [
    { name: 'Travel', icon: 'domain', level: 0 },
    { name: 'Japan 2026', icon: 'folder', level: 1 },
    { name: 'Portugal', icon: 'folder', level: 1 },
  ];
  readonly level = (item: TreeItem) => item.level;
}

const meta = preview.meta({
  title: 'Gallery',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen', controls: { disable: true } },
});

export const Components = meta.story({
  render: () => ({ moduleMetadata: { imports: [ComponentGallery] }, template: '<component-gallery />' }),
});
