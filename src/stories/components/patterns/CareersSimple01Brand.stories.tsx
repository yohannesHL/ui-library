import type { Meta, StoryObj } from "@storybook/react";
import { CareersSimple01Brand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/CareersSimple01Brand",
  component: CareersSimple01Brand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof CareersSimple01Brand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
