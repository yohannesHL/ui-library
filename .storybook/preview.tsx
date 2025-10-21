import type { Preview } from "@storybook/react-vite";
import { ThemeProvider } from "../src/components/utilities/ThemeProvider";
import { densityNames, uiDensities } from "../src/styles/densities";
import { styleNames, uiStyles } from "../src/styles/presets";
import { themeNames, themes } from "../src/themes";
import "../src/index.css";

const preview: Preview = {
  tags: ["autodocs"],
  globalTypes: {
    theme: {
      description: "Color theme applied to every story",
      defaultValue: "default",
      toolbar: {
        title: "Theme",
        items: themeNames.map((value) => ({
          value,
          title: themes[value].displayName,
        })),
      },
    },
    style: {
      description: "Visual style applied to every story",
      defaultValue: "default",
      toolbar: {
        title: "Style",
        items: styleNames.map((value) => ({
          value,
          title: uiStyles[value].displayName,
        })),
      },
    },
    density: {
      description: "Spacing density applied to every story",
      defaultValue: "regular",
      toolbar: {
        title: "Density",
        items: densityNames.map((value) => ({
          value,
          title: uiDensities[value].displayName,
        })),
      },
    },
  },
  parameters: {
    options: {
      storySort: {
        order: [
          "Documentation",
          "Action",
          "Display",
          "Input",
          "Layout",
          "Feedback",
          "Navigation",
          "Utilities",
          "Icons",
          "Patterns",
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
  decorators: [
    (Story, { globals }) => (
      <ThemeProvider
        key={`${globals.theme ?? "default"}-${globals.style ?? "default"}-${globals.density ?? "regular"}`}
        name={globals.theme ?? "default"}
        style={globals.style ?? "default"}
        density={globals.density ?? "regular"}
        defaultColorMode="light"
      >
        <div className="bg-bg-primary text-text-primary p-4 antialiased">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export default preview;
