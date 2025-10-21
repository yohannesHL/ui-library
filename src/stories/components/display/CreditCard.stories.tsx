import type { Meta, StoryObj } from "@storybook/react";
import { CreditCard } from "@/components/display";

const meta: Meta<any> = {
  title: "Display/CreditCard",
  component: CreditCard,
  tags: ["autodocs"],
  args: {
    company: "Untitled.",
    cardNumber: "1234 1234 1234 1234",
    cardHolder: "OLIVIA RHYE",
    cardExpiration: "06/28",
    type: "brand-dark",
  },
  argTypes: {
    type: {
      control: "select",
      options: ["brand-dark", "brand-light", "gray-dark", "gray-light", "transparent", "gradient-strip"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Light: Story = { args: { type: "brand-light" } };
export const Gradient: Story = { args: { type: "transparent-gradient" } };
