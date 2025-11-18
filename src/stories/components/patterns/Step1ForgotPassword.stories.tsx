import type { Meta, StoryObj } from "@storybook/react";
import { Step1ForgotPassword } from "@/components/patterns";

const meta = {
  title: "Patterns/Auth/Step1ForgotPassword",
  component: Step1ForgotPassword,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof Step1ForgotPassword>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
