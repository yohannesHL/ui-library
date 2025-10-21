import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/action/Button";

const meta = {
  title: "Action/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary", "primary-destructive"],
    },
    isDisabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    color: "primary",
    children: "Primary Button",
  },
};

export const Secondary: Story = {
  args: {
    color: "secondary",
    children: "Secondary Button",
  },
};

export const Destructive: Story = {
  args: {
    color: "primary-destructive",
    children: "Destructive Button",
  },
};

export const Disabled: Story = {
  args: {
    color: "primary",
    isDisabled: true,
    children: "Disabled Button",
  },
};
