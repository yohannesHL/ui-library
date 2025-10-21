import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/action/Button";
import { Dialog } from "@/components/layout/Dialog";

const meta = {
  title: "Layout/Dialog",
  component: Dialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PropDriven: Story = {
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

export const ComposedBody: Story = {
  args: {
    trigger: <Button color="secondary">Open composed dialog</Button>,
    title: "Custom content",
    children: (
      <div className="grid gap-3">
        <p>This body uses the children API.</p>
        <label className="grid gap-1">
          <span>Project name</span>
          <input className="rounded-md border border-secondary px-3 py-2" />
        </label>
      </div>
    ),
  },
};

export const CompoundComposition: Story = {
  render: () => (
    <Dialog>
      <Dialog.Trigger><Button color="secondary">Open slot based dialog</Button></Dialog.Trigger>
      <Dialog.Title>Delete project?</Dialog.Title>
      <Dialog.Description>This cannot be undone.</Dialog.Description>
      <Dialog.Content>All project data will be removed.</Dialog.Content>
      <Dialog.Actions>
        <Button slot="close" color="secondary">Cancel</Button>
        <Button slot="close" color="primary-destructive">Delete project</Button>
      </Dialog.Actions>
    </Dialog>
  ),
};
