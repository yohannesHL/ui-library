import type { Meta, StoryObj } from "@storybook/react";
import { SectionDivider } from "@/components/layout";

const meta = {
  title: "Layout/SectionDivider",
  component: SectionDivider,
  tags: ["autodocs"],
} satisfies Meta<typeof SectionDivider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
