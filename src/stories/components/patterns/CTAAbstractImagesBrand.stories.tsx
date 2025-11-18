import type { Meta, StoryObj } from "@storybook/react";
import { CTAAbstractImagesBrand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/CTAAbstractImagesBrand",
  component: CTAAbstractImagesBrand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof CTAAbstractImagesBrand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
