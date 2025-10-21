import type { Meta, StoryObj } from "@storybook/react";
import { NativeSelect } from "@/components/input";

const options = [
  { label: "United Kingdom", value: "gb" },
  { label: "Canada", value: "ca" },
  { label: "Australia", value: "au" },
];

const meta = {
  title: "Input/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
  args: { label: "Country", hint: "Choose your billing country", options },
} satisfies Meta<typeof NativeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
