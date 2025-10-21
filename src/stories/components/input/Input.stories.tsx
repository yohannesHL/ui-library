import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@/components/input";

const meta = {
  title: "Input/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    label: "Email address",
    placeholder: "you@example.com",
    hint: "We'll only use this for account updates.",
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Required: Story = { args: { isRequired: true } };
export const Invalid: Story = { args: { isInvalid: true, hint: "Enter a valid email address." } };
export const Password: Story = { args: { label: "Password", placeholder: "Enter your password", type: "password" } };
export const Small: Story = { args: { size: "sm" } };
