# Lucernario

<p align="center">
  <a href="https://xutyxd.github.io/lucernario/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
      <img alt="Lucernario: Angular components made of light and milky glass" src="assets/hero-light.svg" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@xutyxd/lucernario"><img alt="npm version" src="https://img.shields.io/npm/v/@xutyxd/lucernario?style=flat-square&labelColor=30506c&color=8ac8a6"></a>
  <a href="https://github.com/xutyxd/lucernario/actions/workflows/main.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/xutyxd/lucernario/main.yml?branch=main&style=flat-square&labelColor=30506c"></a>
  <img alt="Angular 22 or later" src="https://img.shields.io/badge/angular-22%2B-73a9e1?style=flat-square&labelColor=30506c">
  <a href="https://github.com/xutyxd/lucernario/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-f0d186?style=flat-square&labelColor=30506c"></a>
</p>

<p align="center">
  <a href="https://xutyxd.github.io/lucernario/"><b>Showcase</b></a> ·
  <a href="https://xutyxd.github.io/lucernario/?path=/story/gallery--components"><b>Components</b></a> ·
  <a href="https://xutyxd.github.io/lucernario/?path=/docs/foundations--docs"><b>Foundations</b></a> ·
  <a href="https://www.npmjs.com/package/@xutyxd/lucernario"><b>npm</b></a>
</p>

**Lucernario** is the Spanish word for a skylight. It is an Angular component library on top of
`@angular/cdk` where light falls on milky glass: translucent sheets, generous corners and soft
tints, with midday and dusk as its light and dark themes. If you know Angular Material you already
know the API: `mat-select` is `lc-select`, `MatDialog` is `LcDialog`.

<a href="https://xutyxd.github.io/lucernario/?path=/story/gallery--components">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/gallery-dark.png">
    <img alt="Gallery of Lucernario components: folders, tags, transfers, buttons, menus and form fields" src="assets/gallery-light.png" width="100%">
  </picture>
</a>

## Features

- **Broad coverage.** Forms, navigation, data tables, overlays and feedback, one entry point each.
- **Made for files.** Tags with their own light, folders drawn with their rule, transfers in parts and
  a dropzone that reads whole folders.
- **Light and dark.** Follows the system, or force it with a class. Plain CSS variables and `light-dark()`.
- **Modern Angular.** Standalone, signal inputs, OnPush and zoneless-ready.
- **Light on the device.** Only what floats uses a real blur; everything else paints it.
- **Self-contained.** Fonts and icons ship in the package, so there are no external requests.

## Quick start

```bash
npm install @xutyxd/lucernario @angular/cdk
```

Add the theme and the fonts in `angular.json`:

```json
"styles": [
  "node_modules/@xutyxd/lucernario/theme.css",
  "node_modules/@xutyxd/lucernario/fonts/fonts.css",
  "src/styles.scss"
]
```

Import what you use:

```ts
import { Component } from '@angular/core';
import { LcButton } from '@xutyxd/lucernario/button';

@Component({
  selector: 'app-upload',
  imports: [LcButton],
  template: `<button lc-button="filled">Upload</button>`,
})
export class Upload {}
```

Theming, dialogs, translations and the list of entry points are in the
[package README](projects/lucernario/README.md).

## Palette

| | Role | Light | Used for |
| --- | --- | --- | --- |
| <img alt="" src="https://img.shields.io/badge/-%20-30506c?style=flat-square" height="16"> | `primary` | Ink `#30506C` | Main actions and selection. It is not a hue: color belongs to the content |
| <img alt="" src="https://img.shields.io/badge/-%20-b39edc?style=flat-square" height="16"> | `secondary` | Mauve `#B39EDC` | A second voice, such as undo |
| <img alt="" src="https://img.shields.io/badge/-%20-f0d186?style=flat-square" height="16"> | `tertiary` | Honey `#F0D186` | Warnings and what expires |
| <img alt="" src="https://img.shields.io/badge/-%20-8ac8a6?style=flat-square" height="16"> | `success` | Sage `#8AC8A6` | What went well |
| <img alt="" src="https://img.shields.io/badge/-%20-ec9289?style=flat-square" height="16"> | `error` | Coral `#EC9289` | Errors and destructive actions |

Tags use another ten soft hues with no meaning of their own: `sky`, `water`, `sage`, `lime`, `honey`, `peach`, `coral`, `rose`, `mauve` and `mist`.

## Development

| Command | What it does |
| --- | --- |
| `npm run storybook` | Storybook on http://localhost:6006 with every component, the docs and a sample page |
| `npm test` | Unit tests (Vitest + jsdom) |
| `npm run build` | Builds the library into `dist/lucernario` and compiles `theme.css` |
| `npm run fonts` | Downloads the fonts again into `projects/lucernario/fonts` (only needed to change them) |
| `npm run build-storybook` | Static Storybook in `storybook-static` |

### Publishing

Releases are automated with [semantic-release](https://semantic-release.gitbook.io) in
`.github/workflows/main.yml`: every push to `main` runs the tests, builds `dist/lucernario` and, if
there are releasable commits, publishes the new version to npm (with provenance) and creates the
tag and GitHub release. Pushes to `develop` publish prereleases on the `next` dist-tag.

- Commits must follow [Conventional Commits](https://www.conventionalcommits.org): `fix:` → patch,
  `feat:` → minor, `feat!:` or `BREAKING CHANGE:` → major. `chore:`, `docs:`, etc. do not release.
- The version in `projects/lucernario/package.json` is a placeholder; semantic-release computes it
  from the git tags and writes it only into `dist/lucernario/package.json`.
- Authentication: an `NPM_TOKEN` repository secret (granular token with publish rights), or npm
  trusted publishing for this repo and workflow (then the secret is not needed).

Manual publish (first release, or emergencies): `npm run build && npm publish dist/lucernario`.

### Showcase

`.github/workflows/showcase.yml` builds Storybook on every push to `main` and publishes it to
[GitHub Pages](https://xutyxd.github.io/lucernario/). It needs **Settings → Pages → Source** set to **GitHub Actions**, once.

A new component needs a `*.stories.ts` with `component` (and `subcomponents`) set, which generates
its docs page, and a card in `docs/gallery.html`.

### Layout

```
assets/              logo, favicon, README banners and gallery screenshots
projects/lucernario/
  styles/            tokens, mixins and the theme (compiled to theme.css)
  fonts/             bundled woff2 files and fonts.css
  core/              theme service, intl, option, date adapter, error state
  <component>/       one secondary entry point per component: code, scss, stories and specs
  docs/              Introduction and Foundations (MDX), the gallery and the sample page
  .storybook/        Storybook config (brand theme, switch for light/dark)
```

### Conventions

- Components are standalone and OnPush, and use signal inputs. Styles use `ViewEncapsulation.None`
  with `lc-` classes, so apps can restyle them.
- Behavior comes from the CDK (overlay, a11y, menu, listbox, stepper, table, tree, dialog). The
  public API mirrors Angular Material.
- Colors are only ever `--lc-*` tokens written with `light-dark()`. Avoid hard-coded colors in
  component styles.
- Real blur (`lc.opal`) is only for what floats. Resting surfaces use `lc.pane`, which does not blur.

## License

[MIT](LICENSE)

The bundled fonts keep their own licenses: Geologica and DM Mono (SIL Open Font License 1.1) and
Material Symbols (Apache 2.0). Their texts are in [`fonts/LICENSES.txt`](projects/lucernario/fonts/LICENSES.txt) and
have to go along with the fonts when you ship them in your app.
