import type { Meta, StoryObj } from "@storybook/react";
import { ContactCenteredMap } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/ContactCenteredMap",
  component: ContactCenteredMap,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof ContactCenteredMap>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
