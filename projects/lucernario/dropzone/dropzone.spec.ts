import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { LcDroppedFile, lcAccepts, lcReadDrop } from './dropped-files';
import { LcDropzone } from './dropzone';

const file = (name: string, type = '') => new File(['x'], name, { type });

function fileEntry(path: string): FileSystemEntry {
  const f = file(path.split('/').at(-1)!);
  return { isFile: true, fullPath: path, file: (ok: (f: File) => void) => ok(f) } as never;
}
/** Gives its children in batches, as Chromium does. */
function folderEntry(path: string, children: FileSystemEntry[], batch: number): FileSystemEntry {
  const createReader = () => {
    let at = 0;
    return {
      readEntries: (ok: (e: FileSystemEntry[]) => void) =>
        ok(children.slice(at, (at += batch))),
    };
  };
  return { isFile: false, fullPath: path, createReader } as never;
}
const transfer = (entries: FileSystemEntry[]) =>
  ({
    types: ['Files'],
    files: [],
    items: entries.map((entry) => ({ kind: 'file', webkitGetAsEntry: () => entry })),
  }) as unknown as DataTransfer;

function drag(type: string, dataTransfer: unknown): Event {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'dataTransfer', { value: dataTransfer });
  return event;
}

@Component({
  imports: [LcDropzone],
  template: `<lc-dropzone
    accept=".arw"
    [disabled]="off()"
    (filesDropped)="files = $event"
  >Drop</lc-dropzone>`,
})
class Host {
  readonly off = signal(false);
  files: LcDroppedFile[] | null = null;
}

describe('dropped files', () => {
  it('goes into folders and past the first batch', async () => {
    const photos = Array.from({ length: 250 }, (_, i) => fileEntry(`/Trip/2026/${i}.arw`));
    const year = folderEntry('/Trip/2026', photos, 100);
    const found = await lcReadDrop(
      transfer([folderEntry('/Trip', [year, fileEntry('/Trip/notes.txt')], 1), fileEntry('/a.pdf')]),
    );
    expect(found.length).toBe(252);
    expect(found[0].path).toBe('Trip/2026/0.arw');
    expect(found.at(-1)!.path).toBe('a.pdf');
  });

  it('applies the rules of `accept`', () => {
    expect(lcAccepts(file('A.ARW'), '.jpg, .arw')).toBe(true);
    expect(lcAccepts(file('a.png', 'image/png'), 'image/*')).toBe(true);
    expect(lcAccepts(file('a.pdf', 'application/pdf'), 'image/*,.txt')).toBe(false);
    expect(lcAccepts(file('a'), '')).toBe(true);
  });
});

describe('LcDropzone', () => {
  it('lights up, and gives only the accepted files', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const zone: HTMLElement = fixture.nativeElement.querySelector('lc-dropzone');

    zone.dispatchEvent(drag('dragover', { types: ['text/plain'] }));
    await fixture.whenStable();
    expect(zone.classList).not.toContain('lc-drop-target--over');

    const data = transfer([fileEntry('/a.arw'), fileEntry('/b.txt')]);
    zone.dispatchEvent(drag('dragover', data));
    await fixture.whenStable();
    expect(zone.classList).toContain('lc-drop-target--over');

    zone.dispatchEvent(drag('drop', data));
    await vi.waitFor(() => expect(fixture.componentInstance.files).toBeTruthy());
    await fixture.whenStable();
    expect(fixture.componentInstance.files!.map((f) => f.path)).toEqual(['a.arw']);
    expect(zone.classList).not.toContain('lc-drop-target--over');
  });

  it('ignores files when disabled, without letting the browser open them', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.off.set(true);
    await fixture.whenStable();
    const zone: HTMLElement = fixture.nativeElement.querySelector('lc-dropzone');
    const event = drag('drop', transfer([fileEntry('/a.arw')]));
    zone.dispatchEvent(event);
    await new Promise((resolve) => setTimeout(resolve));
    expect(event.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.files).toBeNull();
  });
});
