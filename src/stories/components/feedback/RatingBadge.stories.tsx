import type { Meta, StoryObj } from "@storybook/react";
import { RatingBadge } from "@/components/feedback";

const meta = {
  title: "Feedback/RatingBadge",
  component: RatingBadge,
  tags: ["autodocs"],
  args: { rating: 4.9, title: "Top rated", subtitle: "120 customer reviews" },
} satisfies Meta<typeof RatingBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LightTheme: Story = { args: { theme: "light" } };
