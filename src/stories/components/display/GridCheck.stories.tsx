import type { Meta, StoryObj } from "@storybook/react";
import { GridCheck } from "@/components/display";

const meta = {
  title: "Display/GridCheck",
  component: GridCheck,
  tags: ["autodocs"],
  args: { size: "md", className: "size-80" },
  argTypes: { size: { control: "select", options: ["sm", "md"] } },
} satisfies Meta<typeof GridCheck>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
