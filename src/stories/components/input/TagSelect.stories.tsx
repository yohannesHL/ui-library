import type { Meta, StoryObj } from "@storybook/react";
import { TagSelect } from "@/components/input";
import { TagSelectExample } from "../../fixtures";

const meta: Meta<any> = {
  title: "Input/TagSelect",
  component: TagSelect,
  tags: ["autodocs"],
  args: { label: "Team members", placeholder: "Add a person" },
  argTypes: { selectedItems: { control: false }, items: { control: false } },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args) => <TagSelectExample {...args} /> };
