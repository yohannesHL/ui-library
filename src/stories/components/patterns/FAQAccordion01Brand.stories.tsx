import type { Meta, StoryObj } from "@storybook/react";
import { FAQAccordion01Brand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/FAQAccordion01Brand",
  component: FAQAccordion01Brand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof FAQAccordion01Brand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
