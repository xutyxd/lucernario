/**
 * Semantic color of a component.
 * `primary` cobalt · `secondary` mauve · `tertiary` honey · `success` sage · `error` coral · `neutral`.
 */
export type LcColor = 'primary' | 'secondary' | 'tertiary' | 'success' | 'error' | 'neutral';

/** CSS class that maps a color role onto the `--lc-c-*` variables consumed by components. */
export function lcColorClass(color: LcColor | null | undefined): string {
  return color ? `lc-color-${color}` : '';
}

/** Light colors for content that people classify, such as tags and folders. */
export const LC_HUES = [
  'sky',
  'water',
  'sage',
  'lime',
  'honey',
  'peach',
  'coral',
  'rose',
  'mauve',
  'mist',
] as const;

export type LcHue = (typeof LC_HUES)[number];

/** CSS class that sets `--lc-h` to a hue. */
export function lcHueClass(hue: LcHue | null | undefined): string {
  return hue ? `lc-hue-${hue}` : '';
}

/** Always the same hue for the same text. Handy as the default color of a new tag. */
export function lcHueOf(text: string): LcHue {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  // `mist` is left out: it reads as "no color".
  return LC_HUES[(hash >>> 0) % (LC_HUES.length - 1)];
}
