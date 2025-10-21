import type { Meta, StoryObj } from "@storybook/react";
import { Slider } from "@/components/input";

const meta = {
  title: "Input/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: { "aria-label": "Volume", defaultValue: 40 },
  argTypes: {
    labelPosition: { control: "select", options: ["default", "bottom", "top-floating"] },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithBottomValue: Story = { args: { labelPosition: "bottom" } };
export const Range: Story = { args: { "aria-label": "Price range", defaultValue: [20, 80] } };
