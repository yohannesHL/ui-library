import type { Meta, StoryObj } from "@storybook/react";
import { HookForm } from "@/components/input";
import { HookFormExample } from "../../fixtures";

const meta: Meta<any> = {
  title: "Input/HookForm",
  component: HookForm,
  tags: ["autodocs"],
  argTypes: { form: { control: false }, fields: { control: false }, children: { control: false } },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ChildrenComposition: Story = { render: () => <HookFormExample /> };
