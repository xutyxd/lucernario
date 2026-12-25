import { moduleMetadata } from '@storybook/angular-vite';
import { LcDroppedFile, LcDropTarget, LcDropzone } from '@xutyxd/lucernario/dropzone';
import { LcIcon } from '@xutyxd/lucernario/icon';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Dropzone',
  component: LcDropzone,
  subcomponents: { LcDropTarget },
  decorators: [moduleMetadata({ imports: [LcDropzone, LcDropTarget, LcIcon] })],
  parameters: {
    docs: {
      description: {
        component:
          'Takes files and whole folders, and gives each file with its path. `lcDropTarget` does the same on any ' +
          'element, such as the whole page. Import from `@xutyxd/lucernario/dropzone`.',
      },
    },
  },
});

export const Default = meta.story({
  render: () => ({
    props: { files: [] as LcDroppedFile[] },
    template: `
      <div class="lc-story-stack" style="max-width: 520px">
        <lc-dropzone (filesDropped)="files = $event">
          <lc-icon>upload</lc-icon>
          <strong>Drop your files here</strong>
          <span>or click to choose them</span>
        </lc-dropzone>
        @for (item of files; track item.path) { <span class="lc-body-sm">{{ item.path }}</span> }
      </div>`,
  }),
});

export const Disabled = meta.story({
  render: () => ({
    template: `
      <lc-dropzone disabled style="max-width: 520px">
        <lc-icon>cloud_off</lc-icon>
        <strong>No space left</strong>
        <span>Empty the trash to upload more</span>
      </lc-dropzone>`,
  }),
});
