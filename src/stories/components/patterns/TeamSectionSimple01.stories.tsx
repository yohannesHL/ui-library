import type { Meta, StoryObj } from "@storybook/react";
import { TeamSectionSimple01 } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/TeamSectionSimple01",
  component: TeamSectionSimple01,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof TeamSectionSimple01>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
