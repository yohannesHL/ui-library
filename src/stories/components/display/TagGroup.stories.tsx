import type { Meta, StoryObj } from "@storybook/react";
import { TagGroup } from "@/components/display";

const items = [
  { id: "design", label: "Design", count: 4, dot: true },
  { id: "engineering", label: "Engineering", count: 8 },
  { id: "research", label: "Research", count: 2 },
];

const meta = {
  title: "Display/TagGroup",
  component: TagGroup,
  tags: ["autodocs"],
  args: { label: "Topics", items, selectionMode: "multiple" },
} satisfies Meta<typeof TagGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
