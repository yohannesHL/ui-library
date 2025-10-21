import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "@/components/utilities";
import { TooltipExample } from "../../fixtures";

const meta: Meta<any> = {
  title: "Utilities/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  args: { title: "Helpful information", placement: "top" },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args: any) => <TooltipExample {...args} title={args.title ?? "Helpful information"} /> };
export const WithDescription: Story = {
  args: { description: "More detail for this control.", arrow: true },
  render: (args: any) => <TooltipExample {...args} title={args.title ?? "Helpful information"} />,
};
