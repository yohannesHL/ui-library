import type { Meta, StoryObj } from "@storybook/react";
import { BadgeGroup } from "@/components/feedback";

const meta = {
  title: "Feedback/BadgeGroup",
  component: BadgeGroup,
  tags: ["autodocs"],
  args: { label: "Product update", addonText: "New", color: "brand", theme: "light" },
} satisfies Meta<typeof BadgeGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Modern: Story = { args: { theme: "modern", addonText: "Beta", color: "gray" } };
export const TrailingAddon: Story = { args: { align: "trailing", addonText: "12 items" } };
