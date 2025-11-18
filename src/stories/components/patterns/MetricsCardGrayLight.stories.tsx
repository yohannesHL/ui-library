import type { Meta, StoryObj } from "@storybook/react";
import { MetricsCardGrayLight } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/MetricsCardGrayLight",
  component: MetricsCardGrayLight,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof MetricsCardGrayLight>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
