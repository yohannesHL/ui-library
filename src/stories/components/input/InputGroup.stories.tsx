import type { Meta, StoryObj } from "@storybook/react";
import { Input, InputGroup } from "@/components/input";

const meta = {
  title: "Input/InputGroup",
  component: InputGroup,
  tags: ["autodocs"],
  args: {
    label: "Website",
    prefix: "https://",
    input: <Input placeholder="example.com" />,
  },
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
