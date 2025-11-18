import type { Meta, StoryObj } from "@storybook/react";
import { LoginCardCombined } from "@/components/patterns";

const meta = {
  title: "Patterns/Auth/LoginCardCombined",
  component: LoginCardCombined,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof LoginCardCombined>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
