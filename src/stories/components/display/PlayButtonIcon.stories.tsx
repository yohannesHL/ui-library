import type { Meta, StoryObj } from "@storybook/react";
import { PlayButtonIcon } from "@/components/display";

const meta = {
  title: "Display/PlayButtonIcon",
  component: PlayButtonIcon,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof PlayButtonIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="group flex h-64 w-96 items-center justify-center rounded-xl bg-gradient-to-br from-slate-500 via-slate-700 to-slate-900">
      <PlayButtonIcon {...args} />
    </div>
  ),
};
