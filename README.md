# @mnihouze/design-mnidrums

The MniDrums design library: the site's global styles and theme variables, the
drum kit themes, presentational Angular components and the contract between the
core shell and its micro frontends (the Teacher area remote).

Angular 22, standalone components, signal inputs (`input()`, `output()`,
`model()`), `ChangeDetectionStrategy.Eager`. The components hold no texts
(everything comes in through inputs, so each app keeps its own i18n), fetch
nothing and contain no business logic.

## Entry points

| Import | What it has |
| --- | --- |
| `@mnihouze/design-mnidrums` | Components: `PillButtonComponent`, `TagChipComponent`, `SwitchComponent`, `CardComponent`, `AreaTabsComponent` (+ `AreaTab`), `ConfirmDialogComponent`, `NameDialogComponent`, `SearchFieldComponent` |
| `@mnihouze/design-mnidrums/themes` | `KitTheme`, `KIT_THEMES`, `DEFAULT_THEME_ID`, `findTheme(id)`, `themeVariables(theme)` (data and pure helpers, no services) |
| `@mnihouze/design-mnidrums/shell` | `TEACHER_HOST` (`InjectionToken<TeacherHost>`), `TeacherHost`, `HostUser`, `HostRole`, `HostLanguage`, `DEFAULT_API_BASE`, `Message`, `MessageArg` |
| `@mnihouze/design-mnidrums/styles` | SCSS (shipped as source): Material theme, `--t-*` theme variables and their older aliases, `--font-scale`, shared page/card/button/kit styles |

### Styles

In the app's global stylesheet (`src/styles.scss`):

```scss
@use '@mnihouze/design-mnidrums/styles';
```

That emits, in order, these partials, each of which can also be used alone:

| Partial | Contents |
| --- | --- |
| `styles/material` | Angular Material theme (violet, light) on `<html>`; needs `@angular/material` |
| `styles/tokens` | `:root` variables: `--t-*` (default theme Walnut & Brass), the older names (`--wood-dark`, `--brass`, `--cream`…), the kit names (`--ink`, `--paper`, `--gold`, `--gold-deep`, `--chip`, `--danger`…), fonts, radius, shadows and `--font-scale` |
| `styles/base` | Box sizing, body background, headings, links, `.brass-btn`, `.card`, `.page-wrap`, `.page-title`, `.page-subtitle`, text size zoom, `html.reduce-motion`, `html.high-contrast` |
| `styles/kit` | `.kit-card`, `.kit-label`, `.kit-hint`, `.kit-input`, `.kit-round/.kit-pill/.kit-ink/.kit-gold/.kit-icon`, `.kit-switch`, `.kit-seg`, `.kit-progress`, `.kit-page*`, `.kit-columns`, `.kit-range`, `.kit-play` |
| `styles/buttons` | `.tag-format`, `.tag-everyone`, `.tag-teacher`, `.count`, `.outline-btn`, `.primary-btn`, `.open-btn` |
| `styles/library` | `.library-page` (Lessons, Books, Teacher area Books tab) |

For example, an app without Angular Material:

```scss
@use '@mnihouze/design-mnidrums/styles/tokens';
@use '@mnihouze/design-mnidrums/styles/base';
@use '@mnihouze/design-mnidrums/styles/kit';
```

App-specific global rules (the account menu, room for the lesson metronome bar)
stay in the app's own stylesheet.

A micro frontend rendered inside the core page does not need to load the global
styles again: the core already did, and the components only read the CSS
variables.

To switch theme at runtime, set the variables on `<html>`:

```ts
import { findTheme, themeVariables } from '@mnihouze/design-mnidrums/themes';

for (const [name, value] of Object.entries(themeVariables(findTheme('blue')))) {
  document.documentElement.style.setProperty(name, value);
}
```

### Components

All selectors start with `mni-`. Show the dialogs with `@if`: they open as
modal `<dialog>`s when rendered.

```html
<mni-area-tabs [tabs]="tabs" [label]="t.area" [(active)]="tab" />
<mni-search-field [label]="t.search" [placeholder]="t.search" [(value)]="query" />

<mni-card [heading]="t.tags" [subtitle]="t.tagsHint">
  <mni-pill-button mniCardActions variant="primary" (clicked)="naming = true">{{ t.newTag }}</mni-pill-button>
  @for (tag of tags; track tag.id) {
    <mni-tag-chip [label]="tag.name" [count]="tag.uses" [(selected)]="tag.on" />
  }
  <mni-switch [label]="t.published" [(checked)]="published" />
</mni-card>

@if (naming) {
  <mni-name-dialog [heading]="t.newTag" [label]="t.name" [confirmLabel]="t.save" [cancelLabel]="t.cancel"
    (saved)="create($event)" (cancelled)="naming = false" />
}
@if (deleting) {
  <mni-confirm-dialog [heading]="t.deleteTitle(name)" [message]="t.deleteText" danger
    [confirmLabel]="t.delete" [cancelLabel]="t.cancel" (confirmed)="remove()" (cancelled)="deleting = false" />
}
```

| Component | Inputs | Model / outputs |
| --- | --- | --- |
| `mni-pill-button` | `variant` (`outline`, `dark`, `primary`, `ink`, `danger`), `size` (`normal`, `small`), `type`, `disabled`, `ariaLabel`, `pressed` | `clicked` |
| `mni-tag-chip` | `label`*, `count`, `disabled` | `[(selected)]` |
| `mni-switch` | `label`*, `labelHidden`, `disabled` | `[(checked)]` |
| `mni-card` | `heading`, `subtitle`, `headingLevel` (2, 3), `variant` (`card`, `section`); `[mniCardActions]` content goes next to the heading | — |
| `mni-area-tabs` | `tabs`* (`{ id, label, href? }[]`), `label`* | `[(active)]` (tab id; the app navigates) |
| `mni-confirm-dialog` | `heading`*, `message`, `confirmLabel`*, `cancelLabel`*, `danger`, `busy`; extra content is projected | `confirmed`, `cancelled` |
| `mni-name-dialog` | `heading`*, `label`*, `confirmLabel`*, `cancelLabel`*, `message`, `placeholder`, `maxLength` (80), `error`, `busy` | `[(value)]`, `saved` (trimmed name), `cancelled` |
| `mni-search-field` | `label`*, `placeholder` | `[(value)]` |

`*` required.

### Shell contract

The core provides the host; the Teacher area remote injects it.

```ts
// core: app.config.ts
import { DEFAULT_API_BASE, TEACHER_HOST, TeacherHost } from '@mnihouze/design-mnidrums/shell';

{ provide: TEACHER_HOST, useFactory: (): TeacherHost => ({
    user,                                 // Signal<HostUser | null>: { name, email, role: 'visitor' | 'teacher' | 'admin' }
    idToken: () => auth.idToken(),        // Promise<string | null>
    language,                             // Signal<'en' | 'pt-BR'>
    apiBase: DEFAULT_API_BASE,            // '/api'
    navigate: (url) => router.navigateByUrl(url),
  }) }

// remote
const host = inject(TEACHER_HOST);
```

For `TEACHER_HOST` to be the same token in both apps, share the package as a
singleton in Native Federation (`federation.config.js`):

```js
shared: {
  ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
}
```

## Installing

### From GitHub Packages

Add an `.npmrc` next to the app's `package.json`:

```
@mnihouze:registry=https://npm.pkg.github.com
```

Reading GitHub Packages needs a token with `read:packages`. Keep it out of the
repository: put it in your user `~/.npmrc` as
`//npm.pkg.github.com/:_authToken=<token>`, or in CI as `NODE_AUTH_TOKEN`.

```
npm install @mnihouze/design-mnidrums
```

### Locally, from a tarball

```
cd design_mnidrums
npm ci
npm run pack            # builds, then runs npm pack in dist/design-mnidrums
```

This writes `dist/design-mnidrums/mnihouze-design-mnidrums-<version>.tgz`.
Install it in the app:

```
npm install ../design_mnidrums/dist/design-mnidrums/mnihouze-design-mnidrums-0.1.0.tgz
```

## Development

```
npm ci
npx ng test --watch=false        # Vitest unit tests
npx ng build design-mnidrums     # ng-packagr build into dist/design-mnidrums
```

## Publishing

`.github/workflows/publish.yml` runs the tests and the build on every push and
pull request. Pushing a tag `v<version>` that matches the `version` in
`projects/design-mnidrums/package.json` also publishes `dist/design-mnidrums` to
GitHub Packages with the workflow's `GITHUB_TOKEN`.
