import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@/components/utilities/ThemeProvider";

const meta = {
  title: "Utilities/ThemeProvider",
  component: ThemeProvider,
  tags: ["autodocs"],
  args: {
    children: "Sample content",
    defaultColorMode: "system",
    density: "regular",
    name: "default",
    storageKey: "ui-color-mode",
    style: "default",
  },
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DarkMode: Story = { args: { defaultColorMode: "dark" } };
export const LightMode: Story = { args: { defaultColorMode: "light" } };
export const SystemMode: Story = { args: { defaultColorMode: "system" } };
