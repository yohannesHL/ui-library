import type { Meta, StoryObj } from "@storybook/react";
import { CloseButton } from "@/components/action";

const meta = {
  title: "Action/CloseButton",
  component: CloseButton,
  tags: ["autodocs"],
  args: { label: "Close dialog", size: "sm", theme: "light" },
} satisfies Meta<typeof CloseButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Dark: Story = { args: { theme: "dark" } };
export const Large: Story = { args: { size: "lg" } };
export const Disabled: Story = { args: { isDisabled: true } };
