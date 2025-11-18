import type { Meta, StoryObj } from "@storybook/react";
import { PricingAbstractAngles } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/PricingAbstractAngles",
  component: PricingAbstractAngles,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof PricingAbstractAngles>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
