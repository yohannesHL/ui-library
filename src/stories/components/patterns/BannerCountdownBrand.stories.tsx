import type { Meta, StoryObj } from "@storybook/react";
import { BannerCountdownBrand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/BannerCountdownBrand",
  component: BannerCountdownBrand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof BannerCountdownBrand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
