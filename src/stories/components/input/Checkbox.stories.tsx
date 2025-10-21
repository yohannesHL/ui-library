import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "@/components/input";

const meta = {
  title: "Input/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    label: "Remember me",
    hint: "Keep me signed in on this device.",
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultSelected: true } };
export const Disabled: Story = { args: { isDisabled: true } };
export const Medium: Story = { args: { size: "md" } };
