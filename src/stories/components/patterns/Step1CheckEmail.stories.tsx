import type { Meta, StoryObj } from "@storybook/react";
import { Step1CheckEmail } from "@/components/patterns";

const meta = {
  title: "Patterns/Auth/Step1CheckEmail",
  component: Step1CheckEmail,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof Step1CheckEmail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
