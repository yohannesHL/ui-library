import type { Meta, StoryObj } from "@storybook/react";
import { SignupCardCombined } from "@/components/patterns";

const meta = {
  title: "Patterns/Auth/SignupCardCombined",
  component: SignupCardCombined,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof SignupCardCombined>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
