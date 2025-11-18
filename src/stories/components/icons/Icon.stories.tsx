import type { Meta, StoryObj } from "@storybook/react";
import { Icon } from "@/components/icons";
import { iconNames } from "@/components/icons/Icon";

function IconGallery() {
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
      {iconNames.map((name) => (
        <div
          aria-label={name}
          className="flex min-h-24 flex-col items-center justify-center gap-3 rounded-lg border border-border-secondary bg-bg-primary p-3 text-center"
          key={name}
          title={name}
        >
          <Icon name={name} aria-hidden="true" className="size-6 shrink-0" />
          <span className="max-w-full break-words text-xs text-text-secondary">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: "Icons/Icon",
  component: Icon,
  tags: ["autodocs"],
  args: { name: "Dot" },
  parameters: {
    layout: "padded",
    controls: { disable: true },
  },
  argTypes: {
    name: { control: false },
    colorful: { control: false },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  render: () => <IconGallery />,
};
