import type { Meta, StoryObj } from "@storybook/react";
import { MultiSelect } from "@/components/input";

const items = [
  { id: "design", label: "Design" },
  { id: "engineering", label: "Engineering" },
  { id: "product", label: "Product" },
  { id: "research", label: "Research" },
];

const meta: Meta<any> = {
  title: "Input/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  args: { label: "Departments", placeholder: "Choose departments", items },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutSearch: Story = { args: { showSearch: false } };
export const WithoutFooter: Story = { args: { showFooter: false } };
