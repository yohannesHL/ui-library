import type { Meta, StoryObj } from "@storybook/react";
import { GradientScan, QRCode } from "@/components/utilities";

const meta = {
  title: "Utilities/QRCode",
  component: QRCode,
  tags: ["autodocs"],
  args: { value: "https://example.com", size: "md" },
} satisfies Meta<typeof QRCode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Large: Story = { args: { size: "lg" } };
export const ScanningOverlay: Story = {
  render: (args) => (
    <div className="relative w-max">
      <QRCode {...args} />
      <GradientScan />
    </div>
  ),
};
