import type { Meta, StoryObj } from "@storybook/react";
import { RatingStars } from "@/components/feedback";

const meta = {
  title: "Feedback/RatingStars",
  component: RatingStars,
  tags: ["autodocs"],
  args: { rating: 4.5, stars: 5, "aria-label": "Rated 4.5 out of 5" },
} satisfies Meta<typeof RatingStars>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ThreeStars: Story = { args: { rating: 3, stars: 5, "aria-label": "Rated 3 out of 5" } };
export const SevenPointScale: Story = { args: { rating: 5.5, stars: 7, "aria-label": "Rated 5.5 out of 7" } };
