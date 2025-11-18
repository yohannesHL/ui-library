import type { Meta, StoryObj } from "@storybook/react";
import { DropdownMenuFeatureCard } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/DropdownMenuFeatureCard",
  component: DropdownMenuFeatureCard,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof DropdownMenuFeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
