import type { Meta, StoryObj } from "@storybook/react";
import { TextArea } from "@/components/input";

const meta = {
  title: "Input/TextArea",
  component: TextArea,
  tags: ["autodocs"],
  args: {
    label: "Message",
    placeholder: "Write your message...",
    hint: "Include the details we need to help.",
    rows: 4,
  },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Required: Story = { args: { isRequired: true } };
export const Disabled: Story = { args: { isDisabled: true } };
export const Small: Story = { args: { size: "sm" } };
