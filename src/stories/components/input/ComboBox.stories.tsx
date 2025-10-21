import type { Meta, StoryObj } from "@storybook/react";
import { ComboBox } from "@/components/input";

const items = [
  { id: "design", label: "Design" },
  { id: "engineering", label: "Engineering" },
  { id: "product", label: "Product" },
];

const meta = {
  title: "Input/ComboBox",
  component: ComboBox,
  tags: ["autodocs"],
  args: { label: "Department", placeholder: "Search departments", items },
} satisfies Meta<typeof ComboBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithShortcut: Story = { args: { shortcut: true } };
export const Disabled: Story = { args: { isDisabled: true } };
