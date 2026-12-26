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
  <a href="https://www.npmjs.com/package/@xutyxd/lucernario"><img alt="npm version" src="https://img.shields.io/npm/v/@xutyxd/lucernario?style=flat-square&labelColor=195cad&color=4cd18f"></a>
  <a href="https://github.com/xutyxd/lucernario/actions/workflows/main.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/xutyxd/lucernario/main.yml?branch=main&style=flat-square&labelColor=195cad"></a>
  <img alt="Angular 22 or later" src="https://img.shields.io/badge/angular-22%2B-4ba3f7?style=flat-square&labelColor=195cad">
  <a href="https://github.com/xutyxd/lucernario/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-fcc535?style=flat-square&labelColor=195cad"></a>
</p>

<p align="center">
  <a href="https://xutyxd.github.io/lucernario/"><b>Showcase</b></a> ·
  <a href="https://xutyxd.github.io/lucernario/?path=/story/gallery--components"><b>Components</b></a> ·
  <a href="https://xutyxd.github.io/lucernario/?path=/docs/foundations--docs"><b>Foundations</b></a> ·
  <a href="https://www.npmjs.com/package/@xutyxd/lucernario"><b>npm</b></a>
</p>

**Lucernario** is the Spanish word for a skylight. It is an Angular component library on top of
`@angular/cdk` where light falls on milky glass: translucent sheets, generous corners and vivid
tints, with midday and dusk as its light and dark themes. If you know Angular Material you already
know the API: `mat-select` is `lc-select`, `MatDialog` is `LcDialog`.

<p>
  <a href="https://xutyxd.github.io/lucernario/?path=/story/pages--vitral">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/screen-dark.png">
      <img alt="A file manager built with Lucernario: tags to filter, folders drawn as sheets of glass, an upload in parts and a form" src="assets/screen-light.png" width="100%">
    </picture>
  </a>
</p>

## Features

<img alt="" src="assets/hues/sky.svg" width="20" height="20" align="top"> **Broad coverage.** Forms, navigation, data tables, overlays and feedback, one entry point each.

<img alt="" src="assets/hues/sage.svg" width="20" height="20" align="top"> **Made for files.** Tags with their own light, folders drawn with their rule, transfers in parts
and a dropzone that reads whole folders.

<img alt="" src="assets/hues/honey.svg" width="20" height="20" align="top"> **Light and dark.** Midday and dusk. Follows the system, or force it with a class. Plain CSS
variables and `light-dark()`.

<img alt="" src="assets/hues/coral.svg" width="20" height="20" align="top"> **Modern Angular.** Standalone, signal inputs, OnPush and zoneless-ready.

<img alt="" src="assets/hues/mauve.svg" width="20" height="20" align="top"> **Light on the device.** Only what floats uses a real blur; everything else paints it.

<img alt="" src="assets/hues/mist.svg" width="20" height="20" align="top"> **Self-contained.** Fonts and icons ship in the package, so there are no external requests.

## Folders you can read

A folder here is a rule over tags, and it is drawn with that rule: one sheet of glass per condition,
two hues in a sheet when either will do, and an empty sheet for what is left out.

<p>
  <a href="https://xutyxd.github.io/lucernario/?path=/docs/components-folder--docs">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/folders-dark.svg">
      <img alt="Four folders and their rules: photo and travel; photo, japan and 2026; invoice, 2025 or 2026, not work; and an empty sheet for not work" src="assets/folders-light.svg" width="100%">
    </picture>
  </a>
</p>

```html
<a lc-folder name="Invoices" [count]="96" description="invoice, 2025 or 2026, not work"
   [all]="[['sage'], ['peach', 'honey']]" [none]="['mist']" routerLink="/folders/12"></a>
```

## Components

<p>
  <a href="https://xutyxd.github.io/lucernario/?path=/story/gallery--components">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/gallery-dark.png">
      <img alt="Gallery of Lucernario components: folders, tags, transfers, buttons, menus and form fields" src="assets/gallery-light.png" width="100%">
    </picture>
  </a>
</p>

| Group | Components |
| --- | --- |
| <img alt="" src="assets/hues/water.svg" width="20" height="20" align="top"> **Files** | [Folder](https://xutyxd.github.io/lucernario/?path=/docs/components-folder--docs) · [Tag](https://xutyxd.github.io/lucernario/?path=/docs/components-tag--docs) · [Parts](https://xutyxd.github.io/lucernario/?path=/docs/components-parts--docs) · [Dropzone](https://xutyxd.github.io/lucernario/?path=/docs/components-dropzone--docs) |
| <img alt="" src="assets/hues/sky.svg" width="20" height="20" align="top"> **Actions** | [Button](https://xutyxd.github.io/lucernario/?path=/docs/components-button--docs) · [Badge & dot](https://xutyxd.github.io/lucernario/?path=/docs/components-badge-dot--docs) · [Menu](https://xutyxd.github.io/lucernario/?path=/docs/components-menu--docs) · [Icon & divider](https://xutyxd.github.io/lucernario/?path=/docs/components-icon-divider--docs) |
| <img alt="" src="assets/hues/mauve.svg" width="20" height="20" align="top"> **Forms** | [Form field & input](https://xutyxd.github.io/lucernario/?path=/docs/components-form-field--docs) · [Select](https://xutyxd.github.io/lucernario/?path=/docs/components-select--docs) · [Autocomplete](https://xutyxd.github.io/lucernario/?path=/docs/components-autocomplete--docs) · [Chips](https://xutyxd.github.io/lucernario/?path=/docs/components-chips--docs) · [Checkbox, radio & toggles](https://xutyxd.github.io/lucernario/?path=/docs/components-selection-controls--docs) · [Slider](https://xutyxd.github.io/lucernario/?path=/docs/components-slider--docs) · [Datepicker](https://xutyxd.github.io/lucernario/?path=/docs/components-datepicker--docs) · [OTP input](https://xutyxd.github.io/lucernario/?path=/docs/components-otp-input--docs) |
| <img alt="" src="assets/hues/sage.svg" width="20" height="20" align="top"> **Layout and navigation** | [Card](https://xutyxd.github.io/lucernario/?path=/docs/components-card--docs) · [Toolbar](https://xutyxd.github.io/lucernario/?path=/docs/components-toolbar--docs) · [Tabs](https://xutyxd.github.io/lucernario/?path=/docs/components-tabs--docs) · [Sidenav](https://xutyxd.github.io/lucernario/?path=/docs/components-sidenav--docs) · [Stepper](https://xutyxd.github.io/lucernario/?path=/docs/components-stepper--docs) · [List](https://xutyxd.github.io/lucernario/?path=/docs/components-list--docs) · [Expansion panel](https://xutyxd.github.io/lucernario/?path=/docs/components-expansion-panel--docs) · [Tree](https://xutyxd.github.io/lucernario/?path=/docs/components-tree--docs) |
| <img alt="" src="assets/hues/honey.svg" width="20" height="20" align="top"> **Data** | [Table & sort](https://xutyxd.github.io/lucernario/?path=/docs/components-table--docs) · [Paginator](https://xutyxd.github.io/lucernario/?path=/docs/components-paginator--docs) |
| <img alt="" src="assets/hues/coral.svg" width="20" height="20" align="top"> **Feedback and overlays** | [Dialog, drawer & bottom sheet](https://xutyxd.github.io/lucernario/?path=/docs/components-dialog--docs) · [Snack bar](https://xutyxd.github.io/lucernario/?path=/docs/components-snack-bar--docs) · [Alert](https://xutyxd.github.io/lucernario/?path=/docs/components-alert--docs) · [Progress & meter](https://xutyxd.github.io/lucernario/?path=/docs/components-progress-meter--docs) · [Tooltip](https://xutyxd.github.io/lucernario/?path=/docs/components-tooltip--docs) |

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

To let people choose between light and dark, and remember it:

```ts
import { LcTheme, provideLcTheme } from '@xutyxd/lucernario/core';

bootstrapApplication(App, { providers: [provideLcTheme({ defaultMode: 'system' })] });

inject(LcTheme).setMode('dark'); // 'light' | 'dark' | 'system'
```

Theming, dialogs, translations and the list of entry points are in the
[package README](projects/lucernario/README.md).

## Palette

| | Role | Light | Used for |
| --- | --- | --- | --- |
| <img alt="" src="assets/hues/cobalt.svg" width="20" height="20" align="top"> | `primary` | Cobalt `#195CAD` | Main actions and selection. Deeper than the hues, which belong to the content |
| <img alt="" src="assets/hues/mauve.svg" width="20" height="20" align="top"> | `secondary` | Mauve `#AB81EF` | A second voice, such as undo |
| <img alt="" src="assets/hues/honey.svg" width="20" height="20" align="top"> | `tertiary` | Honey `#FCC535` | Warnings and what expires |
| <img alt="" src="assets/hues/sage.svg" width="20" height="20" align="top"> | `success` | Sage `#4CD18F` | What went well |
| <img alt="" src="assets/hues/coral.svg" width="20" height="20" align="top"> | `error` | Coral `#F66D67` | Errors and destructive actions |

Tags have ten vivid hues of their own. They mean nothing to the interface, so people can give them
any meaning:

<p>
  <a href="https://xutyxd.github.io/lucernario/?path=/docs/foundations--docs">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/hues-dark.svg">
      <img alt="The ten hues: sky, water, sage, lime, honey, peach, coral, rose, mauve and mist" src="assets/hues-light.svg" width="100%">
    </picture>
  </a>
</p>

Text meets WCAG AA contrast in both schemes.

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
assets/              logo, favicon, and the pictures of this README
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
