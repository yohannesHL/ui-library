import type { Meta, StoryObj } from "@storybook/react";
import {
  Badge,
  BadgeIcon,
  BadgeWithButton,
  BadgeWithDot,
  BadgeWithFlag,
  BadgeWithIcon,
  BadgeWithImage,
} from "@/components/feedback";
import { CheckCircle } from "@untitledui/icons";

const badgeImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' rx='20' fill='%237F56D9'/%3E%3Ctext x='20' y='25' text-anchor='middle' font-family='sans-serif' font-size='16' fill='white'%3EA%3C/text%3E%3C/svg%3E";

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
export const WithButton: Story = { render: () => <BadgeWithButton label="Filter" buttonLabel="Remove filter" color="brand" /> };
export const WithFlag: Story = { render: () => <BadgeWithFlag label="Australia" flag="AU" color="gray" /> };
export const WithImage: Story = { render: () => <BadgeWithImage label="Alex Morgan" imgSrc={badgeImage} color="gray" /> };
export const IconOnly: Story = { render: () => <BadgeIcon icon={CheckCircle} color="success" /> };
