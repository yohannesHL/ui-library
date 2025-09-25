# UI Library examples

This small Vite app imports the library through its public package name. Its Vite
aliases point that package import at the repository source, so edits to the
library show up without publishing or rebuilding it.

From the repository root:

```bash
npm install --prefix examples
npm run dev --prefix examples
```

The page demonstrates independent theme, style, and density switching, a
registered custom style and density, data driven and composed `Select` options,
and prop-driven `Card` and `Dialog` layouts.
