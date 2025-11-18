import type { Meta, StoryObj } from "@storybook/react";
import { TestimonialCardBrand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/TestimonialCardBrand",
  component: TestimonialCardBrand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof TestimonialCardBrand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
