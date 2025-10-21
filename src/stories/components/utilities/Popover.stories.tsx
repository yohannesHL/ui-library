import type { Meta, StoryObj } from "@storybook/react";
import { Popover } from "@/components/utilities";
import { PopoverExample } from "../../fixtures";

const meta: Meta<any> = {
  title: "Utilities/Popover",
  component: Popover,
  tags: ["autodocs"],
  args: { size: "md" },
  argTypes: { children: { control: false }, triggerRef: { control: false } },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args: any) => <PopoverExample {...args} size={args.size ?? "md"} /> };
export const Small: Story = { args: { size: "sm" }, render: (args: any) => <PopoverExample {...args} size={args.size ?? "sm"} /> };
export const Large: Story = { args: { size: "lg" }, render: (args: any) => <PopoverExample {...args} size={args.size ?? "lg"} /> };
