import type { Meta, StoryObj } from "@storybook/react";
import { Bell01, CheckCircle, Heart, Settings01 } from "@untitledui/icons";
import { FeaturedIcon } from "@/components/icons";

const icons = { Bell: Bell01, Check: CheckCircle, Heart, Settings: Settings01 };

const meta: Meta<any> = {
  title: "Icons/FeaturedIcon",
  component: FeaturedIcon,
  tags: ["autodocs"],
  args: { icon: Bell01, size: "md", color: "brand", theme: "light" },
  argTypes: { icon: { control: "select", options: Object.keys(icons), mapping: icons } },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const GrayModern: Story = { args: { icon: CheckCircle, color: "gray", theme: "modern" } };
export const Success: Story = { args: { icon: CheckCircle, color: "success" } };
export const Large: Story = { args: { icon: Settings01, size: "lg" } };
