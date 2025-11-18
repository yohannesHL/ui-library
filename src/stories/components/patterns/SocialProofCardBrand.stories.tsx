import type { Meta, StoryObj } from "@storybook/react";
import { SocialProofCardBrand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/SocialProofCardBrand",
  component: SocialProofCardBrand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof SocialProofCardBrand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
