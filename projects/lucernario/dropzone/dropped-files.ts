export interface LcDroppedFile {
  readonly file: File;
  /** Path inside what was dropped, e.g. `Holidays/2026/DSC_0481.arw`. Just the name for loose files. */
  readonly path: string;
}

/** Same rules as the `accept` attribute, which browsers do not apply to dropped files. */
export function lcAccepts(file: File, accept: string): boolean {
  const rules = accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);
  if (!rules.length) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith('.')) return name.endsWith(rule);
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

/** Files of a drop, going into folders. Call it inside the event: later the data is gone. */
export function lcReadDrop(data: DataTransfer): Promise<LcDroppedFile[]> {
  const entries = Array.from(data.items ?? [])
    .filter((item) => item.kind === 'file')
    .map((item) => item.webkitGetAsEntry?.() ?? null);

  if (!entries.length || entries.some((entry) => !entry)) {
    return Promise.resolve(Array.from(data.files, (file) => ({ file, path: file.name })));
  }
  return Promise.all(entries.map((entry) => readEntry(entry!))).then((found) => found.flat());
}

async function readEntry(entry: FileSystemEntry): Promise<LcDroppedFile[]> {
  if (entry.isFile) {
    const file = await new Promise<File>((resolve, reject) =>
      (entry as FileSystemFileEntry).file(resolve, reject),
    );
    return [{ file, path: entry.fullPath.replace(/^\//, '') || file.name }];
  }
  const reader = (entry as FileSystemDirectoryEntry).createReader();
  const found: LcDroppedFile[] = [];
  // `readEntries` gives at most 100 at a time in Chromium, and an empty list at the end.
  for (;;) {
    const batch = await new Promise<FileSystemEntry[]>((resolve, reject) =>
      reader.readEntries(resolve, reject),
    );
    if (!batch.length) return found;
    for (const child of batch) found.push(...(await readEntry(child)));
  }
}
