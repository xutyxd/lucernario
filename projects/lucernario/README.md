# Lucernario

<p align="center">
  <a href="https://xutyxd.github.io/lucernario/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/xutyxd/lucernario/main/assets/hero-dark.svg">
      <img alt="Lucernario: Angular components made of light and milky glass" src="https://raw.githubusercontent.com/xutyxd/lucernario/main/assets/hero-light.svg" width="100%">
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

Angular components where light falls on milky glass, built on `@angular/cdk`: translucent sheets,
generous corners and vivid tints, with light and dark mode out of the box. The API follows Angular
Material: `lc-select` works like `mat-select`, `LcDialog` like `MatDialog`, and so on.

- Angular 22+, standalone, signals, zoneless-ready, OnPush.
- One entry point per component: `@xutyxd/lucernario/button`, `@xutyxd/lucernario/dialog`…
- Themed with CSS custom properties (`--lc-*`) and `light-dark()`, with no runtime theming code.
- Fonts (Geologica, DM Mono, Material Symbols) are bundled, so there are no external requests.

<p>
  <a href="https://xutyxd.github.io/lucernario/?path=/story/gallery--components">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/xutyxd/lucernario/main/assets/gallery-dark.png">
      <img alt="Gallery of Lucernario components: folders, tags, transfers, buttons, menus and form fields" src="https://raw.githubusercontent.com/xutyxd/lucernario/main/assets/gallery-light.png" width="100%">
    </picture>
  </a>
</p>

## Install

```bash
npm install @xutyxd/lucernario @angular/cdk
```

Add the stylesheets in `angular.json`:

```json
"styles": [
  "node_modules/@xutyxd/lucernario/theme.css",
  "node_modules/@xutyxd/lucernario/fonts/fonts.css",
  "src/styles.scss"
]
```

If you would rather include the theme from Sass, which also gives you the mixins:

```scss
@use '@xutyxd/lucernario' as lc;

@include lc.theme();

.sidebar {
  @include lc.pane;      // also: opal, inset, skylight, press, focus-ring, dot, panel, row…
  @include lc.type(title-md);
}
```

## Usage

```ts
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { LcButton } from '@xutyxd/lucernario/button';
import { LC_FORM_FIELD_DIRECTIVES } from '@xutyxd/lucernario/form-field';
import { LcInput } from '@xutyxd/lucernario/input';
import { LcSelect } from '@xutyxd/lucernario/select';
import { LcOption } from '@xutyxd/lucernario/core';

@Component({
  imports: [ReactiveFormsModule, LcButton, LcInput, LcSelect, LcOption, ...LC_FORM_FIELD_DIRECTIVES],
  template: `
    <lc-form-field>
      <lc-label>Email</lc-label>
      <input lcInput type="email" [formControl]="email" />
      <lc-error>Enter a valid email</lc-error>
    </lc-form-field>

    <lc-form-field>
      <lc-label>Region</lc-label>
      <lc-select [formControl]="region">
        <lc-option value="tyo">Tokyo</lc-option>
        <lc-option value="osa">Osaka</lc-option>
      </lc-select>
    </lc-form-field>

    <button lc-button="filled">Sign in</button>
  `,
})
export class SignIn {
  email = new FormControl('');
  region = new FormControl('tyo');
}
```

Overlays are services, as in Material:

```ts
const dialog = inject(LcDialog);

dialog.open(RenameDialog, { data: { name: 'Travel' } });
dialog.confirm({ title: 'Delete folder?', confirmText: 'Delete', color: 'error' }).subscribe((ok) => …);
inject(LcSnackBar).open('Link copied', 'Undo');
```

## Light and dark

The theme follows `prefers-color-scheme`. To force a mode, add `class="lc-dark"` or
`class="lc-light"` to `<html>` or to any subtree. To let users choose, and remember their
choice:

```ts
import { provideLcTheme, LcTheme } from '@xutyxd/lucernario/core';

bootstrapApplication(App, { providers: [provideLcTheme({ defaultMode: 'system' })] });

inject(LcTheme).setMode('dark'); // 'light' | 'dark' | 'system'
```

## Color

Components take `color="primary | secondary | tertiary | success | error | neutral"` (cobalt, mauve,
honey, sage, coral, graphite). The palette is fixed, but you can override any token:

```css
:root {
  --lc-primary: light-dark(#195cad, #9fdafd);
  --lc-radius: 10px;
}
```

To put the current role's colors on your own elements, use `.lc-color-{role}` together with
the generic `--lc-c-*` variables (`--lc-c`, `--lc-c-on`, `--lc-c-container`,
`--lc-c-on-container`, `--lc-c-accent`).

Content that people classify has its own ten hues: `sky`, `water`, `sage`, `lime`, `honey`, `peach`, `coral`, `rose`, `mauve` and `mist`.
They are `--lc-hue-{name}`, and `.lc-hue-{name}` sets `--lc-h`. `lcHueOf(text)` gives a text always the
same hue.

## Files, tags and transfers

<p>
  <a href="https://xutyxd.github.io/lucernario/?path=/docs/components-folder--docs">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/xutyxd/lucernario/main/assets/folders-dark.svg">
      <img alt="Four folders and their rules, drawn as sheets of glass" src="https://raw.githubusercontent.com/xutyxd/lucernario/main/assets/folders-light.svg" width="100%">
    </picture>
  </a>
</p>

```html
<lc-tag hue="sky">photo</lc-tag>

<!-- One sheet per condition, and an empty one for what is left out. -->
<a lc-folder name="Travel" [count]="1284" description="photo and travel, but not work"
   [all]="[['sky'], ['water']]" [none]="['mist']" routerLink="/folders/12"></a>

<!-- Cells light up as parts arrive, in any order. -->
<lc-parts [total]="320" [done]="arrived()" [active]="inFlight()" aria-label="holiday.mov" />

<main lcDropTarget (filesDropped)="upload($event)">…</main>
```

## Strings

Built-in labels are in English. To change them:

```ts
import { provideLcIntl } from '@xutyxd/lucernario/core';

providers: [provideLcIntl({ close: 'Cerrar', itemsPerPage: 'Elementos por página' })];
```

Dates go through `LcDateAdapter`, which defaults to native `Date` and `Intl` formatting. To
use another date library, provide your own adapter.

## Components

| Entry point | Exports |
| --- | --- |
| `core` | `LcTheme`, `provideLcTheme`, `LcIntl`, `LcOption`, `LcOptgroup`, `LcDateAdapter`, `LcErrorStateMatcher` |
| `icon` | `LcIcon` (Material Symbols) |
| `divider` | `LcDivider` |
| `button` | `LcButton` (`lc-button="filled | tonal | outlined | text | soft"`), `LcIconButton` |
| `badge` | `LcBadge`, `LcDot` |
| `clipboard` | `LcCopyButton` |
| `card` | `LC_CARD` |
| `alert` | `LcAlert` |
| `toolbar` | `LC_TOOLBAR` |
| `progress-bar`, `progress-spinner`, `meter` | `LcProgressBar`, `LcProgressSpinner`, `LcMeter` |
| `form-field`, `input` | `LC_FORM_FIELD_DIRECTIVES`, `LcInput`, `LcPasswordToggle` |
| `select`, `autocomplete`, `chips` | `LcSelect`, `LC_AUTOCOMPLETE`, `LC_CHIPS` |
| `checkbox`, `radio`, `slide-toggle`, `button-toggle`, `slider` | `LcCheckbox`, `LC_RADIO`, `LcSlideToggle`, `LC_BUTTON_TOGGLE`, `LcSlider` |
| `datepicker` | `LC_DATEPICKER`, `LcCalendar` |
| `otp-input` | `LcOtpInput` |
| `tabs`, `menu`, `sidenav`, `stepper` | `LC_TABS`, `LC_MENU`, `LC_SIDENAV`, `LC_STEPPER` |
| `list`, `expansion`, `tree` | `LC_LIST`, `LC_EXPANSION`, `LC_TREE` |
| `table`, `sort`, `paginator` | `LC_TABLE`, `LcTableDataSource`, `LC_SORT`, `LcPaginator` |
| `tag`, `folder`, `parts`, `dropzone` | `LcTag`, `LcTagSet`, `LcFolder`, `LcSheets`, `LcParts`, `LcDropzone`, `LcDropTarget` |
| `dialog`, `bottom-sheet`, `snackbar`, `tooltip` | `LcDialog`, `LcBottomSheet`, `LcSnackBar`, `LcTooltip` |

Live examples and the API of every component are in the [showcase](https://xutyxd.github.io/lucernario/).

## License

MIT

The bundled fonts keep their own licenses: Geologica and DM Mono (SIL Open Font License 1.1) and
Material Symbols (Apache 2.0). Their texts are in [`fonts/LICENSES.txt`](https://github.com/xutyxd/lucernario/blob/main/projects/lucernario/fonts/LICENSES.txt) and
have to go along with the fonts when you ship them in your app.
