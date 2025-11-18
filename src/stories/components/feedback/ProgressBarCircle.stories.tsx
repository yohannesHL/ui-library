import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBarCircle, ProgressBarHalfCircle } from "@/components/feedback";

const meta = {
  title: "Feedback/ProgressBarCircle",
  component: ProgressBarCircle,
  tags: ["autodocs"],
  args: { value: 68, size: "md", label: "Storage" },
} satisfies Meta<typeof ProgressBarCircle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Circular: Story = {};
export const HalfCircle: Story = { render: (args) => <ProgressBarHalfCircle {...args} /> };
