import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "@/components/input";

const meta = {
  title: "Input/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  args: { label: "Email notifications", hint: "Receive product updates by email." },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { defaultSelected: true } };
export const Slim: Story = { args: { slim: true } };
export const Disabled: Story = { args: { isDisabled: true } };
