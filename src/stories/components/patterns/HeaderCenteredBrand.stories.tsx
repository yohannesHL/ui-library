import type { Meta, StoryObj } from "@storybook/react";
import { HeaderCenteredBrand } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/HeaderCenteredBrand",
  component: HeaderCenteredBrand,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof HeaderCenteredBrand>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
