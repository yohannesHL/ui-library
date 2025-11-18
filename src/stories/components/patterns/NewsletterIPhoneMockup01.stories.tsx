import type { Meta, StoryObj } from "@storybook/react";
import { NewsletterIPhoneMockup01 } from "@/components/patterns";

const meta = {
  title: "Patterns/Marketing/NewsletterIPhoneMockup01",
  component: NewsletterIPhoneMockup01,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof NewsletterIPhoneMockup01>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
