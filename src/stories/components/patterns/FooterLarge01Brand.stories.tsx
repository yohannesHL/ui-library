import type { Meta, StoryObj } from "@storybook/react";
import { FooterLarge01Brand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/FooterLarge01Brand",
  component: FooterLarge01Brand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof FooterLarge01Brand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
