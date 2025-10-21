import type { Meta, StoryObj } from "@storybook/react";
import { ImageCropper } from "@/components/utilities";
import { CropperExample } from "../../fixtures";

const meta: Meta<any> = {
  title: "Utilities/ImageCropper",
  component: ImageCropper,
  tags: ["autodocs"],
  argTypes: { crop: { control: false }, onChange: { control: false }, children: { control: false } },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { render: (args) => <CropperExample {...args} /> };
