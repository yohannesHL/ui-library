import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/action";
import { Card } from "@/components/layout";

const meta = {
  title: "Layout/Card",
  component: Card,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "w-[350px]",
    eyebrow: "Project",
    title: "Create project",
    description: "Deploy your new project in one click.",
    content: <p className="text-sm text-text-secondary">The card content is configured through props.</p>,
    footer: <Button color="primary">Deploy</Button>,
  },
};
