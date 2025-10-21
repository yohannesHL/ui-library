import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Card } from "@/components/layout/Card";
import { CardHeader, CardTitle, CardContent } from "@/components/layout/card/Card";
import { Button } from "@/components/action/Button";

const meta = {
  title: 'Layout/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Create project</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-4">
          <p className="text-sm text-text-secondary">Deploy your new project in one-click.</p>
          <Button color="primary">Deploy</Button>
        </div>
      </CardContent>
    </Card>
  ),
};

export const PropDriven: Story = {
  args: {
    className: "w-[350px]",
    eyebrow: "Prop driven",
    title: "Create project",
    description: "Deploy your new project in one click.",
    content: <p className="text-sm">The card body is supplied as a direct prop.</p>,
    footer: <Button color="primary">Deploy</Button>,
  },
};
