import { create } from 'storybook/theming/create';

export type Scheme = 'light' | 'dark' | 'system';

// Storybook needs literal colors, so these repeat the values of styles/_tokens.scss.
const shared = {
  brandTitle: 'Lucernario',
  brandUrl: 'https://github.com/xutyxd/lucernario',
  brandTarget: '_blank',
  fontBase: "'Geologica', system-ui, sans-serif",
  fontCode: "'DM Mono', ui-monospace, monospace",
  appBorderRadius: 16,
  inputBorderRadius: 10,
};

const light = create({
  ...shared,
  base: 'light',
  brandImage: './logo-light.svg',
  colorPrimary: '#195cad',
  colorSecondary: '#195cad',
  appBg: '#dceefd',
  appContentBg: '#f0f8fe',
  appPreviewBg: '#f0f8fe',
  appHoverBg: '#cbe5fe',
  appBorderColor: '#c8daea',
  textColor: '#2b3a47',
  textInverseColor: '#ffffff',
  textMutedColor: '#576572',
  barBg: '#f0f8fe',
  barTextColor: '#576572',
  barHoverColor: '#195cad',
  barSelectedColor: '#195cad',
  buttonBg: '#ffffff',
  buttonBorder: '#c8daea',
  booleanBg: '#dceefd',
  booleanSelectedBg: '#ffffff',
  inputBg: '#ffffff',
  inputBorder: '#c8daea',
  inputTextColor: '#2b3a47',
});

const dark = create({
  ...shared,
  base: 'dark',
  brandImage: './logo-dark.svg',
  colorPrimary: '#9fdafd',
  colorSecondary: '#4ba3f7',
  appBg: '#142036',
  appContentBg: '#203046',
  appPreviewBg: '#203046',
  appHoverBg: '#2a4f77',
  appBorderColor: '#32455e',
  textColor: '#e1e9ef',
  textInverseColor: '#142036',
  textMutedColor: '#a8b7c1',
  barBg: '#203046',
  barTextColor: '#a8b7c1',
  barHoverColor: '#9fdafd',
  barSelectedColor: '#9fdafd',
  buttonBg: '#32455e',
  buttonBorder: '#32455e',
  booleanBg: '#142036',
  booleanSelectedBg: '#32455e',
  inputBg: '#142036',
  inputBorder: '#32455e',
  inputTextColor: '#e1e9ef',
});

export const prefersDark = matchMedia('(prefers-color-scheme: dark)');

/** Storybook theme for a value of the toolbar's scheme switch. */
export function storybookTheme(scheme: Scheme) {
  return scheme === 'dark' || (scheme === 'system' && prefersDark.matches) ? dark : light;
}
