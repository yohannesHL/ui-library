import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/action";
import { FileTrigger } from "@/components/input";

const meta = {
  title: "Input/FileTrigger",
  component: FileTrigger,
  tags: ["autodocs"],
  args: { label: "Upload a file", acceptedFileTypes: ["image/*"] },
} satisfies Meta<typeof FileTrigger>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const MultipleFiles: Story = { args: { allowsMultiple: true, label: "Upload images" } };
export const CustomTrigger: Story = {
  args: { label: undefined },
  render: () => <FileTrigger acceptedFileTypes={["application/pdf"]}><Button color="secondary">Choose a PDF</Button></FileTrigger>,
};
