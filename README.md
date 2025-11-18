# UI Library

A React component library with configurable themes, visual styles, and spacing
density.


## Install

### npm

When the package is published to npm, install it with:

```bash
npm install @yohanneshl/ui-library
```

### GitHub repository

Install directly from GitHub:

```bash
npm install github:yohanneshl/ui-library
```

The repository includes the checked-in `dist` bundle, so the package can be
used without a separate build step. You can also add it to `package.json`:

```json
{
  "dependencies": {
    "@yohanneshl/ui-library": "github:yohanneshl/ui-library"
  }
}
```

### GitHub Packages

Add the registry and an environment-backed token to your `.npmrc`:

```ini
@yohanneshl:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_PACKAGES_TOKEN}
```

Then install the package:

```bash
npm install @yohanneshl/ui-library
```

The token needs the `read:packages` permission. 



## Browse and develop

Start Storybook locally with:

```bash
npm run storybook
```

Stories are written directly under `src/stories/components`. Keep variants in
the public component's story file.

Runnable integration examples live in `examples/`. Start the example app with:

```bash
npm install --prefix examples
npm run dev --prefix examples
```

## Public API and source layout

Import components from `@yohanneshl/ui-library`. The source components are
organized by role under `src/components` (`action`, `display`, `input`,
`layout`, `feedback`, `navigation`, `utilities`, `icons`, and `patterns`). The
`src/components/index.ts` barrel defines the component public exports;
supporting implementation pieces remain internal unless exported there.

## Publish a release

Package publishing is a manual GitHub Actions workflow. Run **Publish package**
from the Actions tab to publish to npm and GitHub Packages. npm publishing uses
the repository's `NPM_TOKEN` secret; GitHub Packages publishing uses the
workflow's `GITHUB_TOKEN`.
