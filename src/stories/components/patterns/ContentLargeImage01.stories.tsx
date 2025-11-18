import type { Meta, StoryObj } from "@storybook/react";
import { ContentLargeImage01 } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/ContentLargeImage01",
  component: ContentLargeImage01,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof ContentLargeImage01>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
