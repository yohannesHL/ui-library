import type { Meta, StoryObj } from "@storybook/react";
import { IPhoneMockup } from "@/components/display";

const screen = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="750" height="1624"><rect width="750" height="1624" fill="#f4f3ff"/><rect x="64" y="220" width="622" height="180" rx="32" fill="#7f56d9"/><rect x="64" y="460" width="622" height="90" rx="24" fill="#e9d7fe"/><rect x="64" y="590" width="622" height="90" rx="24" fill="#e9d7fe"/></svg>',
)}`;

const meta: Meta<any> = {
  title: "Display/IPhoneMockup",
  component: IPhoneMockup,
  tags: ["autodocs"],
  args: { image: screen, theme: "light" },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {};
export const Dark: Story = { args: { imageDark: screen, theme: "dark" } };
