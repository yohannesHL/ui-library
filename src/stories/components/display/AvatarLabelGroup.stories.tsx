import type { Meta, StoryObj } from "@storybook/react";
import { AvatarLabelGroup } from "@/components/display";

const meta: Meta<any> = {
  title: "Display/AvatarLabelGroup",
  component: AvatarLabelGroup,
  tags: ["autodocs"],
  args: {
    title: "Olivia Rhye",
    subtitle: "olivia@example.com",
    initials: "OR",
    size: "md",
  },
  argTypes: { src: { control: "text" } },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithStatus: Story = { args: { status: "online", verified: true } };
export const Large: Story = { args: { size: "lg" } };
