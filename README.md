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
    <ThemeProvider name="default" style="default" density="regular" defaultColorMode="system">
      <Button>Click me</Button>
    </ThemeProvider>
  );
}
```

## Storybook

Run the component library with `npm run storybook`. Main components have
curated stories with useful defaults and variants; the generator fills in
simple docs for eligible top-level components without a curated page. Storybook
opens into the documentation catalog: choose a category, then a component.
Component implementation folders do not become extra sidebar groups. Icons
are collected in the Icon gallery instead of appearing as dozens of separate
pages. Theme, style, and density switches are available in the preview toolbar.
Build the static Storybook with `npm run build-storybook`.

## Theming

### ThemeProvider

The `ThemeProvider` manages color themes, visual styles, spacing density, and color mode (light/dark).

```tsx
import { ThemeProvider } from '@yohanneshl/ui-library';

<ThemeProvider
  name="neutral"         // Theme identifier: 'default' | 'neutral'
  style="flat"            // Style identifier: 'default' | 'flat'
  density="compact"       // Density: 'minimal' | 'compact' | 'regular' | 'comfortable'
  defaultColorMode="system"  // Color mode: 'light' | 'dark' | 'system'
  storageKey="my-app-color-mode"  // localStorage key for persistence
>
  {children}
</ThemeProvider>
```

Themes control color values and color mode. Styles control visual treatment such
as radius and elevation. Density controls the shared spacing scale; text sizes
remain fixed for readability. These settings can be changed separately. The
bundled `default` style preserves the current look; `flat` removes radius and
shadow from components that use shared design tokens. Apps can register
additional token styles with the `styles` prop:

```tsx
const appStyles = {
  tactile: {
    displayName: "Tactile",
    cssVars: {
      "--radius-lg": "0.875rem",
      "--shadow-xs": "var(--shadow-xs-skeuomorphic)",
    },
  },
};

<ThemeProvider name="neutral" style="tactile" styles={appStyles}>
  {children}
</ThemeProvider>
```

Apps can register additional densities with the `densities` prop:

```tsx
const appDensities = {
  spacious: { displayName: "Spacious", spacing: "0.3125rem" },
};

<ThemeProvider density="spacious" densities={appDensities}>
  {children}
</ThemeProvider>
```

`useTheme()` exposes `style`, `styleId`, `setStyle`, and `availableStyles`, plus
`density`, `densityId`, `setDensity`, and `availableDensities`.

### Available Themes

| Theme ID  | Description |
|-----------|-------------|
| `default` | Blue-based primary colors |
| `neutral` | Grayscale neutral palette |

### Available Densities

| Density ID | Base spacing | Use |
|------------|--------------|-----|
| `minimal` | 3px | Smallest component and layout spacing |
| `compact` | 3.5px | Dense screens and data-heavy views |
| `regular` | 4px | Default balance |
| `comfortable` | 4.5px | Roomier controls and layouts |

Changing density updates the root spacing variable once; spacing utility classes
reuse it instead of requiring density-specific props on each component. The
browser recalculates styles and layout for elements that use those utilities.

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
    densityId,      // Current spacing density ('minimal' | 'compact' | 'regular' | 'comfortable')
    setDensity,     // Change spacing density: setDensity('comfortable')
    availableDensities,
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

Components are organized by role:

- `action/`, `input/`, and `navigation/` contain interactive controls grouped by
  what they do.
- `display/`, `feedback/`, `layout/`, and `utilities/` contain visual content,
  status components, page structure, and supporting behavior.
- `icons/` contains reusable icon assets.
- `patterns/` contains composed sections and complete flows. Marketing sections
  live under `patterns/marketing/`; authentication and page flows live beside it.

`src/components/index.ts` is the public component export barrel. Supporting
parts and implementation files remain internal unless that barrel exports them.

## Component Examples

### Button

```tsx
import { Button } from '@yohanneshl/ui-library';

<Button color="primary" size="md">Primary</Button>
<Button color="secondary">Secondary</Button>
<Button color="primary-destructive">Delete</Button>
<Button color="tertiary">Tertiary</Button>
<Button color="link-color">Link</Button>
```

### Input

```tsx
import { Input } from '@yohanneshl/ui-library';

<Input
  label="Email"
  placeholder="you@example.com"
  hint="We'll never share your email"
/>
```

### Select

`Select` accepts either data-driven `options` or composed `Select.Option` children.
With `options`, the standard option rows are rendered automatically; a render
function remains available for custom data-driven rows.

```tsx
const teams = [
  { id: "design", label: "Design" },
  { id: "engineering", label: "Engineering" },
];

<Select label="Team" options={teams} selectedKey={team} onSelectionChange={setTeam} />

<Select label="Team" selectedKey={team} onSelectionChange={setTeam}>
  <Select.Option id="design" label="Design">Design</Select.Option>
  <Select.Option id="engineering" label="Engineering">Engineering</Select.Option>
</Select>
```

Set `options` to an empty array to render an empty collection. `options` and static
option children are mutually exclusive. The previous `items` prop remains as a
deprecated alias.

For large collections, prefer `options`: it avoids traversing JSX children and is
easier to virtualize. Both forms still build and render an option collection, so
virtualization is the next step when rendering every option becomes expensive.

### Card

Use direct props for a standard card layout, or use the slot components for full
control. `children` can add custom body content to a prop-driven card.

```tsx
import { Button, Card } from '@yohanneshl/ui-library';

<Card
  eyebrow="Workspace"
  title="Project settings"
  description="Manage project access and defaults."
  content={<p>Current plan: Pro</p>}
  actions={<Button color="tertiary">More</Button>}
  footer={<Button color="primary">Save changes</Button>}
/>

<Card>
  <Card.Header>
    <Card.Title>Card Title</Card.Title>
  </Card.Header>
  <Card.Content>
    Card content goes here
  </Card.Content>
</Card>
```

### Dialog

The standard dialog can be described with props. Use `children` for a custom
body, or use the compound slots to control the trigger, heading, body, and actions.

```tsx
import { Dialog, Button } from '@yohanneshl/ui-library';

<Dialog
  trigger={<Button>Open Dialog</Button>}
  title="Confirm Action"
  description="Are you sure you want to continue?"
  content="This action cannot be undone."
  actions={[
    { label: 'Cancel', color: 'secondary' },
    { label: 'Confirm', color: 'primary' },
  ]}
>
  <p>Optional custom dialog content.</p>
</Dialog>

<Dialog>
  <Dialog.Trigger><Button>Open Dialog</Button></Dialog.Trigger>
  <Dialog.Title>Confirm Action</Dialog.Title>
  <Dialog.Description>Are you sure you want to continue?</Dialog.Description>
  <Dialog.Content>This action cannot be undone.</Dialog.Content>
  <Dialog.Actions>
    <Button slot="close" color="secondary">Cancel</Button>
    <Button slot="close" color="primary">Confirm</Button>
  </Dialog.Actions>
</Dialog>
```

### Collection components

```tsx
import { ButtonGroup, RadioGroup, TagGroup, TagList, Tag } from '@yohanneshl/ui-library';

<ButtonGroup aria-label="Text alignment" items={[
  { id: 'left', label: 'Left' },
  { id: 'center', label: 'Center' },
  { id: 'right', label: 'Right' },
]} />

<RadioGroup aria-label="Plan" options={[
  { value: 'standard', label: 'Standard' },
  { value: 'pro', label: 'Pro', hint: 'For teams' },
]} />

<TagGroup label="Topics" items={[
  { id: 'design', label: 'Design' },
  { id: 'engineering', label: 'Engineering' },
]} />

<TagGroup label="Topics">
  <TagList><Tag id="design">Design</Tag></TagList>
</TagGroup>
```

### HookForm

Pass field descriptors when the form layout is data-driven. Use children and
`FormField` when the form needs a custom structure.

```tsx
<HookForm
  form={form}
  fields={[
    { name: 'email', render: ({ field }) => <Input label="Email" {...field} /> },
    { name: 'name', render: ({ field }) => <Input label="Name" {...field} /> },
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

Color themes provide the palette. Radius and elevation are visual style tokens;
spacing is controlled by density.

## Storybook story generation

```bash
npm run stories:generate              # Add missing stories; update changed prop contracts
npm run stories:generate -- --dry-run # List planned changes without writing
npm test                              # Check story generator behavior
npm run storybook                     # Generates stories before starting Storybook
```

Generation also runs before `npm run build-storybook`. When adding components while
Storybook is already running, rerun `npm run stories:generate`; Storybook picks up
the new files.

The generator uses the installed TypeScript compiler and `tsconfig.json` to find
exported React components directly inside each top-level component category.
It skips icon assets and implementation files in nested folders. Components
deeper in the source tree can remain part of the public API, but do not get
separate Storybook pages. Use a handwritten story under
`src/stories/components` when a component needs a meaningful example, child
composition, controlled state, or a gallery. `Icon` and `Illustration` are
curated galleries for their larger asset collections.
Each generated component gets a Docs page, a primary/default example, and
individual variants for its local literal-union and boolean props. These are
individual prop variations, not every combination of all props. Storybook titles
use only the component category and component name; source folders do not become
nested sidebar levels.

Generated files live in `src/stories/generated`. Their headers record the source
component, a generation hash (prop contract plus generator schema version), and a
content checksum. There are no timestamps, random values, network calls, or
AI-generated code in the generation process.

- Repeated runs leave unchanged files byte-for-byte intact, including their modification times.
- A new component adds only its own story file.
- Moving a component updates its generated source marker, title, and import path.
- Changes to prop names, types, optionality, local inherited/nested types, union branches,
  or destructured default values update only the affected generated stories.
- Bumping the generator schema version refreshes generated output after template or
  grouping changes.
- Styling, render-body, and comment changes do not rewrite stories.
- Handwritten stories under `src/stories/components` are never overwritten.
- If a generated story was edited by hand, a required update stops with a clear conflict.
  Move custom examples to a handwritten story and remove the generated copy to take ownership.
- When a component is moved into a nested folder or removed, the generator deletes
  its old generated story only after checking the generated header and content
  checksum. Edited generated stories stop the run so their examples can be moved
  into a handwritten story first.

### Examples that need context or sample data

Provider-dependent controls use typed examples in `src/stories/fixtures.tsx`.
`scripts/story-fixtures.mjs` maps source component keys to those examples, lists
props supplied by a wrapper, and can override generated args with TypeScript
expressions. Missing required values that cannot be inferred stop generation
before any files are written; add a fixture for that component.

## Runnable examples

The `examples/` app imports the public package API and demonstrates style/theme
switching plus both Select composition modes. Run it with `npm install --prefix
examples` followed by `npm run dev --prefix examples`.

For example, Select's fixture supplies its collection items and children, while
the generated stories continue to control its size and disabled state. Updating
a fixture's React implementation takes effect directly in Storybook.

Fixture arg configuration changes deliberately do not rewrite existing stories
automatically. To apply an intentional fixture change to one component, use its
exact key from the story's `@component` header:

```bash
npm run stories:generate -- --refresh 'src/components/input/select/Select.tsx#Select'
```

`--refresh` can be repeated for several components. It still protects handwritten
stories and edited generated files. Commit generated stories alongside the
component changes so reviewers can see the relevant differences.

## License

MIT
