import type { Meta, StoryObj } from "@storybook/react";
import { RadioGroup } from "@/components/input";

const options = [
  { value: "starter", label: "Starter", hint: "For personal projects" },
  { value: "team", label: "Team", hint: "For growing teams" },
  { value: "enterprise", label: "Enterprise", hint: "For larger organizations" },
];

const meta = {
  title: "Input/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: { "aria-label": "Plan", options, defaultValue: "team" },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const DisabledOption: Story = {
  args: { options: [...options.slice(0, 2), { ...options[2], isDisabled: true }] },
};
