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
  colorPrimary: '#30506c',
  colorSecondary: '#30506c',
  appBg: '#e5eef5',
  appContentBg: '#f2f8fb',
  appPreviewBg: '#f2f8fb',
  appHoverBg: '#d7e9f8',
  appBorderColor: '#d0dbe4',
  textColor: '#2b3a47',
  textInverseColor: '#ffffff',
  textMutedColor: '#576572',
  barBg: '#f2f8fb',
  barTextColor: '#576572',
  barHoverColor: '#30506c',
  barSelectedColor: '#30506c',
  buttonBg: '#ffffff',
  buttonBorder: '#d0dbe4',
  booleanBg: '#e5eef5',
  booleanSelectedBg: '#ffffff',
  inputBg: '#ffffff',
  inputBorder: '#d0dbe4',
  inputTextColor: '#2b3a47',
});

const dark = create({
  ...shared,
  base: 'dark',
  brandImage: './logo-dark.svg',
  colorPrimary: '#d0e9f4',
  colorSecondary: '#73a9e1',
  appBg: '#1d2732',
  appContentBg: '#283440',
  appPreviewBg: '#283440',
  appHoverBg: '#365067',
  appBorderColor: '#3c4955',
  textColor: '#e1e9ef',
  textInverseColor: '#1d2732',
  textMutedColor: '#a8b7c1',
  barBg: '#283440',
  barTextColor: '#a8b7c1',
  barHoverColor: '#d0e9f4',
  barSelectedColor: '#d0e9f4',
  buttonBg: '#3c4955',
  buttonBorder: '#3c4955',
  booleanBg: '#1d2732',
  booleanSelectedBg: '#3c4955',
  inputBg: '#1d2732',
  inputBorder: '#3c4955',
  inputTextColor: '#e1e9ef',
});

export const prefersDark = matchMedia('(prefers-color-scheme: dark)');

/** Storybook theme for a value of the toolbar's scheme switch. */
export function storybookTheme(scheme: Scheme) {
  return scheme === 'dark' || (scheme === 'system' && prefersDark.matches) ? dark : light;
}
