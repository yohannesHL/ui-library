import { useState } from "react";
import {
  Button,
  Card,
  Dialog,
  RatingBadge,
  Select,
  ThemeProvider,
  useTheme,
} from "@yohanneshl/ui-library";
import type { UIStyle } from "@yohanneshl/ui-library";

const teams = [
  { id: "design", label: "Design", supportingText: "8 members" },
  { id: "engineering", label: "Engineering", supportingText: "16 members" },
  { id: "operations", label: "Operations", supportingText: "5 members" },
];

const localStyles: Record<string, UIStyle> = {
  tactile: {
    displayName: "Tactile",
    cssVars: {
      "--radius-lg": "0.875rem",
      "--radius-xl": "1.125rem",
      "--shadow-xs": "0 1px 2px rgb(16 24 40 / 8%)",
    },
  },
};

const localDensities = {
  spacious: { displayName: "Spacious", spacing: "0.3125rem" },
};

function ThemeControls() {
  const {
    availableStyles,
    availableThemes,
    availableDensities,
    colorMode,
    densityId,
    resolvedColorMode,
    setColorMode,
    setDensity,
    setStyle,
    setTheme,
    styleId,
    themeId,
  } = useTheme();

  return (
    <div className="example-settings">
      <label className="example-control">
        <span>Style</span>
        <select value={styleId} onChange={(event) => setStyle(event.target.value)}>
          {availableStyles.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
      </label>

      <label className="example-control">
        <span>Density</span>
        <select value={densityId} onChange={(event) => setDensity(event.target.value)}>
          {availableDensities.map((density) => (
            <option key={density} value={density}>
              {density}
            </option>
          ))}
        </select>
      </label>

      <label className="example-control">
        <span>Theme</span>
        <select value={themeId} onChange={(event) => setTheme(event.target.value)}>
          {availableThemes.map((theme) => (
            <option key={theme} value={theme}>
              {theme}
            </option>
          ))}
        </select>
      </label>

      <label className="example-control">
        <span>Color mode</span>
        <select value={colorMode} onChange={(event) => setColorMode(event.target.value as typeof colorMode)}>
          <option value="system">System ({resolvedColorMode})</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </label>
    </div>
  );
}

function SelectExamples() {
  const [dataSelection, setDataSelection] = useState("design");
  const [childSelection, setChildSelection] = useState("design");

  return (
    <div className="example-panel-grid">
      <section className="example-panel">
        <h2>Data driven options</h2>
        <p>Pass records as options; the library renders the standard option rows.</p>
        <Select
          label="Team"
          options={teams}
          selectedKey={dataSelection}
          onSelectionChange={(key) => setDataSelection(String(key))}
        />
      </section>

      <section className="example-panel">
        <h2>Composed options</h2>
        <p>Use option elements when each row needs custom content or props.</p>
        <Select
          label="Team"
          selectedKey={childSelection}
          onSelectionChange={(key) => setChildSelection(String(key))}
        >
          <Select.Option id="design" label="Design" supportingText="8 members">
            Design
          </Select.Option>
          <Select.Option
            id="engineering"
            label="Engineering"
            supportingText="16 members"
          >
            Engineering
          </Select.Option>
          <Select.Option id="operations" label="Operations" isDisabled>
            Operations · unavailable
          </Select.Option>
        </Select>
      </section>
    </div>
  );
}

function ExamplePage() {
  return (
    <main className="example-shell">
      <div className="example-content">
        <p>UI Library</p>
        <h1>One API, different styles</h1>
        <p>
          Switch the theme, visual style, and spacing density independently,
          then compare data driven and composed Select, Card, and Dialog APIs.
        </p>

        <div className="example-theme-swatch">
          Theme primary color preview
        </div>

        <ThemeControls />
        <SelectExamples />

        <section className="example-composition-grid">
          <Card
            className="example-config-card"
            eyebrow="Prop driven"
            title="Project settings"
            description="A card assembled from direct content props."
            content={<p>Configure the common card slots without composing wrappers.</p>}
            footer={<Button color="secondary">Manage project</Button>}
          />

          <Card className="example-config-card">
            <Card.Header>
              <Card.Title>Composed card</Card.Title>
              <p className="text-sm text-tertiary">The existing slot API remains available.</p>
            </Card.Header>
            <Card.Content>
              <Button color="secondary">Open settings</Button>
            </Card.Content>
          </Card>

          <div className="example-panel">
            <h2>Dialog props</h2>
            <p>Open a dialog assembled from title, content, and action data.</p>
            <Dialog
              trigger={<Button color="primary">Open dialog</Button>}
              title="Save changes?"
              description="Your updated project settings are ready to save."
              content={<p>Changes apply to all project members.</p>}
              actions={[
                { label: "Cancel", color: "secondary" },
                { label: "Save changes", color: "primary" },
              ]}
            />
            <div style={{ marginTop: "1rem" }}>
              <Dialog>
                <Dialog.Trigger><Button color="secondary">Composed dialog</Button></Dialog.Trigger>
                <Dialog.Title>Discard changes?</Dialog.Title>
                <Dialog.Description>Your edits have not been saved.</Dialog.Description>
                <Dialog.Content>Continue and discard the changes?</Dialog.Content>
                <Dialog.Actions>
                  <Button slot="close" color="secondary">Keep editing</Button>
                  <Button slot="close" color="primary-destructive">Discard</Button>
                </Dialog.Actions>
              </Dialog>
            </div>
          </div>
        </section>

        <div className="example-actions">
          <Button color="primary">Primary action</Button>
          <Button color="secondary">Secondary action</Button>
        </div>

        <section className="example-panel" style={{ marginTop: "1rem" }}>
          <RatingBadge title="Component library" subtitle="Style, theme, and density preview" rating={4.5} />
        </section>
      </div>
    </main>
  );
}

export function App() {
  return (
    <ThemeProvider
      name="default"
      style="default"
      styles={localStyles}
      density="regular"
      densities={localDensities}
    >
      <ExamplePage />
    </ThemeProvider>
  );
}
