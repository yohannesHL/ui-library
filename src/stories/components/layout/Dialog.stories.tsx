import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/action";
import { Dialog } from "@/components/layout";

const meta = {
  title: "Layout/Dialog",
  component: Dialog,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    trigger: <Button color="primary">Open dialog</Button>,
    title: "Save changes?",
    description: "Your updated settings are ready to save.",
    content: "These changes apply to all project members.",
    actions: [
      { label: "Cancel", color: "secondary" },
      { label: "Save", color: "primary" },
    ],
  },
};
