import { ChangeDetectionStrategy, Component, signal, ViewEncapsulation } from '@angular/core';
import { LcAlert } from '@xutyxd/lucernario/alert';
import { LcButton, LcIconButton } from '@xutyxd/lucernario/button';
import { LC_CARD } from '@xutyxd/lucernario/card';
import { LcCheckbox } from '@xutyxd/lucernario/checkbox';
import { LcHue } from '@xutyxd/lucernario/core';
import { LcDivider } from '@xutyxd/lucernario/divider';
import { LcDropTarget } from '@xutyxd/lucernario/dropzone';
import { LcFolder, LcSheets } from '@xutyxd/lucernario/folder';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcIcon } from '@xutyxd/lucernario/icon';
import { LcInput } from '@xutyxd/lucernario/input';
import { LC_MENU } from '@xutyxd/lucernario/menu';
import { LcParts } from '@xutyxd/lucernario/parts';
import { LcSlideToggle } from '@xutyxd/lucernario/slide-toggle';
import { LC_TABLE } from '@xutyxd/lucernario/table';
import { LcTag, LcTagSet } from '@xutyxd/lucernario/tag';
import { LC_TOOLBAR } from '@xutyxd/lucernario/toolbar';
import preview from '../.storybook/preview';

interface Tag {
  name: string;
  hue: LcHue;
}

interface Folder {
  name: string;
  count: number;
  rule: string;
  all: LcHue[][];
  none: LcHue[];
}

const tag = (name: string, hue: LcHue): Tag => ({ name, hue });

@Component({
  selector: 'vitral-home',
  imports: [
    LcAlert, LcButton, LcIconButton, ...LC_CARD, LcCheckbox, LcDivider, LcDropTarget, LcFolder, LcSheets,
    ...LC_FORM_FIELD_DIRECTIVES, LcIcon, LcInput, ...LC_MENU, LcParts, LcSlideToggle, ...LC_TABLE, LcTag, LcTagSet,
    ...LC_TOOLBAR,
  ],
  templateUrl: './vitral.html',
  styleUrl: './vitral.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class VitralHome {
  readonly count = signal(14);
  readonly picked = signal<ReadonlySet<string>>(new Set(['photo', '2026']));
  readonly columns = ['name', 'tags', 'size'];

  readonly tags = [
    tag('photo', 'sky'), tag('travel', 'water'), tag('japan', 'coral'), tag('2026', 'honey'), tag('2025', 'peach'),
    tag('invoice', 'sage'), tag('home', 'lime'), tag('music', 'mauve'), tag('wedding', 'rose'), tag('work', 'mist'),
  ];
  readonly folders: Folder[] = [
    { name: 'Travel', count: 1284, rule: 'photo and travel', all: [['sky'], ['water']], none: [] },
    { name: 'Japan 2026', count: 412, rule: 'Travel, japan and 2026', all: [['sky'], ['coral'], ['honey']], none: [] },
    { name: 'Invoices', count: 96, rule: 'invoice, 2025 or 2026, not work', all: [['sage'], ['peach', 'honey']], none: ['mist'] },
    { name: 'Concerts', count: 58, rule: 'music and live', all: [['mauve'], ['rose']], none: [] },
    { name: 'Wedding', count: 930, rule: 'wedding, photo or music, not private', all: [['rose'], ['sky', 'mauve'], ['lime']], none: ['mist'] },
    { name: 'Library', count: 203, rule: 'book', all: [['peach']], none: [] },
  ];
  readonly files = [
    { icon: 'image', name: 'DSC_0481.arw', tags: [this.tags[0], this.tags[3]], size: '48.2 MB' },
    { icon: 'picture_as_pdf', name: 'Rental agreement.pdf', tags: [this.tags[6]], size: '1.1 MB' },
    { icon: 'music_note', name: 'Rehearsal 3, small room.flac', tags: [this.tags[7]], size: '212 MB' },
    { icon: 'folder_zip', name: 'laptop-backup.tar.zst', tags: [] as Tag[], size: '18.4 GB' },
  ];

  // Parts arrive out of order: solid at first, with gaps towards the front.
  readonly done = Array.from({ length: 320 }, (_, i) => i).filter((i) => i < 170 || (i < 232 && (i * 7) % 11 < 7));
  readonly active = Array.from({ length: 320 }, (_, i) => i).filter((i) => i > 196 && i < 240 && (i * 7) % 11 >= 9);

  pick(name: string): void {
    const next = new Set(this.picked());
    if (!next.delete(name)) next.add(name);
    this.picked.set(next);
  }
}

const meta = preview.meta({
  title: 'Pages',
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen', controls: { disable: true } },
});

export const Vitral = meta.story({
  render: () => ({ moduleMetadata: { imports: [VitralHome] }, template: '<vitral-home />' }),
});
