# UI Library

A React component library with customizable brand themes and dark/light mode support.

## Installation

### From npm (when published)

```bash
npm install @yohanneshl/ui-library
```

### From GitHub

```bash
npm install github:yohanneshl/ui-library
```

Or add to your `package.json`:

```json
{
  "dependencies": {
    "@yohanneshl/ui-library": "github:yohanneshl/ui-library"
  }
}
```

## Quick Start

Wrap your application with `ThemeProvider` and import the styles:

```tsx
import { ThemeProvider, Button } from '@yohanneshl/ui-library';
import '@yohanneshl/ui-library/styles/globals.css';

function App() {
  return (
    <ThemeProvider id="default" defaultColorMode="system">
      <Button>Click me</Button>
    </ThemeProvider>
  );
}
```

## Theming

### ThemeProvider

The `ThemeProvider` component manages brand themes and color modes (light/dark).

```tsx
import { ThemeProvider } from '@yohanneshl/ui-library';

<ThemeProvider
  id="neutral"           // Theme identifier: 'default' | 'neutral'
  defaultColorMode="system"  // Color mode: 'light' | 'dark' | 'system'
  storageKey="my-app-color-mode"  // localStorage key for persistence
>
  {children}
</ThemeProvider>
```

### Available Themes

| Theme ID  | Description |
|-----------|-------------|
| `default` | Blue-based primary colors |
| `neutral` | Grayscale neutral palette |

### useTheme Hook

Access and control theming from any component:

```tsx
import { useTheme } from '@yohanneshl/ui-library';

function ThemeSwitcher() {
  const {
    theme,           // Current theme configuration
    themeId,         // Current theme id ('default', 'neutral')
    setTheme,        // Change theme: setTheme('neutral')
    colorMode,       // Current mode setting ('light', 'dark', 'system')
    resolvedColorMode, // Actual applied mode ('light' or 'dark')
    setColorMode,    // Change mode: setColorMode('dark')
    availableThemes, // Array of available theme names
  } = useTheme();

  return (
    <div>
      <select value={themeId} onChange={(e) => setTheme(e.target.value)}>
        {availableThemes.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      <button onClick={() => setColorMode(resolvedColorMode === 'dark' ? 'light' : 'dark')}>
        Toggle {resolvedColorMode === 'dark' ? '☀️' : '🌙'}
      </button>
    </div>
  );
}
```

## Components

Components are organized into categories:

### Base Components

- `Button` - Primary action button with variants
- `Badge` - Status indicator labels
- `ThemeProvider` - Theme context provider

### Form Components

- `Input` - Text input field
- `Checkbox` - Checkbox input
- `Switch` - Toggle switch
- `Select` - Dropdown select

### Feedback Components

- `Dialog` - Modal dialog
- `Tooltip` - Hover tooltip

### Data Display Components

- `Avatar` - User avatar with fallback
- `Tabs` - Tabbed content panels

### Container Components

- `Card` - Content card container

## Component Examples

### Button

```tsx
import { Button } from '@yohanneshl/ui-library';

<Button variant="primary" size="md">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
```

### Input

```tsx
import { Input } from '@yohanneshl/ui-library';

<Input
  label="Email"
  placeholder="you@example.com"
  description="We'll never share your email"
/>
```

### Card

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@yohanneshl/ui-library';

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    Card content goes here
  </CardContent>
</Card>
```

### Dialog

```tsx
import { Dialog, Button } from '@yohanneshl/ui-library';

<Dialog
  trigger={<Button>Open Dialog</Button>}
  title="Confirm Action"
  description="Are you sure you want to continue?"
>
  <Button>Confirm</Button>
</Dialog>
```

### Tabs

```tsx
import { Tabs } from '@yohanneshl/ui-library';

<Tabs
  tabs={[
    { id: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
    { id: 'tab2', label: 'Tab 2', content: <div>Content 2</div> },
  ]}
/>
```

## CSS Variables

The library uses CSS custom properties for theming. Each theme defines:

- `--primary`, `--primary-foreground`
- `--secondary`, `--secondary-foreground`
- `--background`, `--foreground`
- `--muted`, `--muted-foreground`
- `--accent`, `--accent-foreground`
- `--destructive`, `--destructive-foreground`
- `--border`, `--input`, `--ring`
- `--radius`

## Storybook story generation

```bash
npm run stories:generate              # Add missing stories; update changed prop contracts
npm run stories:generate -- --dry-run # List planned changes without writing
npm run stories:check                 # CI: exit 1 if generation is needed
npm run test:story-generator          # Test preservation and change detection
npm run storybook                     # Generates stories before starting Storybook
```

Generation also runs before `npm run build-storybook`. When adding components while
Storybook is already running, rerun `npm run stories:generate`; Storybook picks up
the new files.

The generator uses the installed TypeScript compiler and `tsconfig.json` to find
exported React components throughout `src/components`, including icons, internal
building blocks, default exports, memo/forwardRef wrappers, classes, and compound
components. Re-export aliases share one story. Each component gets a Docs page,
a default example, and individual variants for its local literal-union and boolean
props. These are individual prop variations, not every combination of all props.

Generated files live in `src/stories/generated`. Their headers record the source
component, its prop-contract hash, and a content checksum. There are no timestamps,
random values, network calls, or AI-generated code in the generation process.

- Repeated runs leave unchanged files byte-for-byte intact, including their modification times.
- A new component adds only its own story file.
- Changes to prop names, types, optionality, local inherited/nested types, union branches,
  or destructured default values update only the affected generated stories.
- Styling, render-body, and comment changes do not rewrite stories.
- Handwritten stories, including the existing Button and Card stories, are never overwritten.
- If a generated story was edited by hand, a required update stops with a clear conflict.
  Move custom examples to a handwritten story and remove the generated copy to take ownership.
- Component removal or renaming does not delete files automatically. Remove its old generated
  story explicitly, then rerun the generator.

### Examples that need context or sample data

Provider-dependent controls use typed examples in `src/stories/fixtures.tsx`.
`scripts/story-fixtures.mjs` maps source component keys to those examples, lists
props supplied by a wrapper, and can override generated args with TypeScript
expressions. Missing required values that cannot be inferred stop generation
before any files are written; add a fixture for that component.

For example, Select's fixture supplies its collection items and children, while
the generated stories continue to control its size and disabled state. Updating
a fixture's React implementation takes effect directly in Storybook.

Changes to generator templates or fixture arg configuration deliberately do not
rewrite existing stories automatically. To apply an intentional change to one
component, use its exact key from the story's `@component` header:

```bash
npm run stories:generate -- --refresh 'src/components/base/select/Select.tsx#Select'
```

`--refresh` can be repeated for several components. It still protects handwritten
stories and edited generated files. Commit generated stories alongside the
component changes so reviewers can see the relevant differences.

## License

MIT
