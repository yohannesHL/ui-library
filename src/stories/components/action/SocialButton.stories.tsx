import type { Meta, StoryObj } from "@storybook/react";
import { SocialButton } from "@/components/action/SocialButton";

const meta = {
  title: "Action/SocialButton",
  component: SocialButton,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    children: "Continue with Google",
    social: "google",
    theme: "color",
    size: "lg",
  },
  argTypes: {
    social: {
      control: "select",
      options: ["google", "facebook", "apple", "twitter", "figma", "dribble"],
    },
    theme: { control: "select", options: ["brand", "color", "gray"] },
    size: { control: "radio", options: ["md", "lg"] },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof SocialButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Facebook: Story = {
  args: { children: "Continue with Facebook", social: "facebook" },
};
export const Apple: Story = {
  args: { children: "Continue with Apple", social: "apple" },
};
