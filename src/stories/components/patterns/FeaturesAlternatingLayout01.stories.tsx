import type { Meta, StoryObj } from "@storybook/react";
import { FeaturesAlternatingLayout01 } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/FeaturesAlternatingLayout01",
  component: FeaturesAlternatingLayout01,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof FeaturesAlternatingLayout01>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
