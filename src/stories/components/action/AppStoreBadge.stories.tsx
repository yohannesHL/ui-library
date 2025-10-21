import type { Meta, StoryObj } from "@storybook/react";
import { AppStoreBadge } from "@/components/action";

const meta = {
  title: "Action/AppStoreBadge",
  component: AppStoreBadge,
  tags: ["autodocs"],
  args: { variant: "apple", size: "md", href: "#" },
  argTypes: { variant: { control: "select", options: ["apple", "google"] } },
} satisfies Meta<typeof AppStoreBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Apple: Story = {};
export const GooglePlay: Story = { args: { variant: "google" } };
export const Large: Story = { args: { size: "lg" } };
