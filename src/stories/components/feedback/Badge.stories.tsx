import type { Meta, StoryObj } from "@storybook/react";
import { Badge, BadgeWithDot, BadgeWithIcon } from "@/components/feedback";
import { CheckCircle } from "@untitledui/icons";

const meta = {
  title: "Feedback/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { label: "In progress", color: "brand", type: "pill-color", size: "md" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Modern: Story = { args: { type: "modern", color: "gray" } };
export const WithDot: Story = { render: () => <BadgeWithDot label="Active" color="success" /> };
export const WithIcon: Story = { render: () => <BadgeWithIcon label="Verified" iconLeading={CheckCircle} color="brand" /> };
