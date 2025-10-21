import type { Meta, StoryObj } from "@storybook/react";
import { ButtonGroup } from "@/components/action";

const items = [
  { id: "left", label: "Left" },
  { id: "center", label: "Center" },
  { id: "right", label: "Right" },
];

const meta = {
  title: "Action/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  args: { "aria-label": "Text alignment", items, defaultSelectedKeys: ["center"] },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
