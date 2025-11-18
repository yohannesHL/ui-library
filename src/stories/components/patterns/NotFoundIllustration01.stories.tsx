import type { Meta, StoryObj } from "@storybook/react";
import { NotFoundIllustration01 } from "@/components/patterns";

const meta = {
  title: "Patterns/Pages/NotFoundIllustration01",
  component: NotFoundIllustration01,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof NotFoundIllustration01>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
