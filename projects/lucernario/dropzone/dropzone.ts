import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  inject,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import { LcDroppedFile, lcAccepts, lcReadDrop } from './dropped-files';

/** Loads the styles of `lcDropTarget`, which has no template of its own. */
@Component({
  template: '',
  styleUrl: 'dropzone.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Without it Angular takes every style loader for the same component, and only loads the first
  host: { 'lc-drop-target-styles': '' },
})
export class _LcDropTargetStyles {}

/**
 * Accepts files and folders dropped on any element, for example the whole page.
 *
 *   <main lcDropTarget (filesDropped)="upload($event)">…</main>
 */
@Directive({
  selector: '[lcDropTarget]',
  exportAs: 'lcDropTarget',
  host: {
    class: 'lc-drop-target',
    '[class.lc-drop-target--over]': 'over()',
    '(dragenter)': 'onDrag($event)',
    '(dragover)': 'onDrag($event)',
    '(dragleave)': 'onLeave($event)',
    '(drop)': 'onDrop($event)',
  },
})
export class LcDropTarget {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** Same syntax as the native `accept`. */
  readonly accept = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly filesDropped = output<LcDroppedFile[]>();
  /** Something dropped could not be read, for example a file that was deleted meanwhile. */
  readonly dropFailed = output<unknown>();

  private readonly isOver = signal(false);
  /** Files are being dragged over the element. */
  readonly over = this.isOver.asReadonly();

  constructor() {
    inject(_CdkPrivateStyleLoader).load(_LcDropTargetStyles);
  }

  /** @docs-private */
  emit(files: LcDroppedFile[]): void {
    const accepted = files.filter(({ file }) => lcAccepts(file, this.accept()));
    if (accepted.length) this.filesDropped.emit(accepted);
  }

  protected onDrag(event: DragEvent): void {
    // Text or elements of the page dragged around are not for us.
    if (!event.dataTransfer?.types.includes('Files')) return;
    // Also when disabled: otherwise the browser would leave the page to open the file.
    event.preventDefault();
    event.dataTransfer.dropEffect = this.disabled() ? 'none' : 'copy';
    this.isOver.set(!this.disabled());
  }

  protected onLeave(event: DragEvent): void {
    // Moving over a child also fires `dragleave`.
    if (!this.host.contains(event.relatedTarget as Node | null)) this.isOver.set(false);
  }

  protected onDrop(event: DragEvent): void {
    this.isOver.set(false);
    if (!event.dataTransfer?.types.includes('Files')) return;
    event.preventDefault();
    event.stopPropagation();
    if (this.disabled()) return;
    lcReadDrop(event.dataTransfer).then(
      (files) => this.emit(files),
      (error: unknown) => this.dropFailed.emit(error),
    );
  }
}

/**
 * Area to drop files on, or to click and choose them.
 *
 *   <lc-dropzone (filesDropped)="upload($event)">
 *     <lc-icon>upload</lc-icon>
 *     <strong>Drop your files here</strong>
 *     <span>or click to choose them</span>
 *   </lc-dropzone>
 */
@Component({
  selector: 'lc-dropzone',
  exportAs: 'lcDropzone',
  template: `
    <label class="lc-dropzone__area">
      <input
        type="file"
        class="lc-dropzone__input"
        [multiple]="multiple()"
        [attr.webkitdirectory]="directory() ? '' : null"
        [accept]="target.accept()"
        [disabled]="target.disabled()"
        (change)="onChoose($event)"
      />
      <ng-content />
    </label>
  `,
  styleUrl: 'dropzone.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: LcDropTarget,
      inputs: ['accept', 'disabled'],
      outputs: ['filesDropped', 'dropFailed'],
    },
  ],
  host: {
    class: 'lc-dropzone',
    '[class.lc-dropzone--disabled]': 'target.disabled()',
  },
})
export class LcDropzone {
  protected readonly target = inject(LcDropTarget);

  readonly multiple = input(true, { transform: booleanAttribute });
  /** The picker chooses a folder instead of files. Dropping takes both either way. */
  readonly directory = input(false, { transform: booleanAttribute });

  protected onChoose(event: Event): void {
    const native = event.target as HTMLInputElement;
    this.target.emit(
      Array.from(native.files ?? [], (file) => ({
        file,
        path: file.webkitRelativePath || file.name,
      })),
    );
    // So that choosing the same file again fires `change`.
    native.value = '';
  }
}
