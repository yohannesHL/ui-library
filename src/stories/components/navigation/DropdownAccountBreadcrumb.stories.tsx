import type { Meta, StoryObj } from "@storybook/react";
import { DropdownAccountBreadcrumb } from "@/components/navigation";

const meta = {
  title: "Navigation/DropdownAccountBreadcrumb",
  component: DropdownAccountBreadcrumb,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof DropdownAccountBreadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
