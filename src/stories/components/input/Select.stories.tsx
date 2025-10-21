import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "@/components/input";

const options = [
  { id: "alex", label: "Alex Morgan", supportingText: "Design" },
  { id: "sam", label: "Sam Rivera", supportingText: "Engineering" },
  { id: "jules", label: "Jules Chen", supportingText: "Product" },
];

const meta = {
  title: "Input/Select",
  component: Select,
  tags: ["autodocs"],
  args: { label: "Team member", placeholder: "Choose a person", options },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { isDisabled: true } };
