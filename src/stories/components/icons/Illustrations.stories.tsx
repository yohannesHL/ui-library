import { useEffect, useState } from "react";
import type { ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Illustration } from "@/components/display";

type IllustrationName = ComponentProps<typeof Illustration>["name"];
type IllustrationSize = NonNullable<ComponentProps<typeof Illustration>["size"]>;

const illustrations: { name: IllustrationName; label: string }[] = [
  { name: "box", label: "Box" },
  { name: "cloud", label: "Cloud" },
  { name: "documents", label: "Documents" },
  { name: "credit-card", label: "Credit card" },
];

function IllustrationGallery({ name, size = "lg", ...props }: ComponentProps<typeof Illustration>) {
  const [selectedName, setSelectedName] = useState(name);
  const selected = illustrations.find((item) => item.name === selectedName) ?? illustrations[0];

  useEffect(() => setSelectedName(name), [name]);

  const choose = (value: IllustrationName) => setSelectedName(value);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <section className="grid gap-4 rounded-xl border border-border-secondary bg-bg-primary p-4 md:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="flex min-h-80 flex-col items-center justify-center gap-5 rounded-lg bg-bg-secondary p-8 text-center">
          <div>
            <p className="text-sm text-text-tertiary">Selected illustration</p>
            <h2 className="mt-1 text-lg font-semibold text-text-primary">{selected.label}</h2>
          </div>
          <Illustration name={selectedName} size={size} {...props} />
        </div>

        <div className="flex flex-col gap-3 p-2">
          <label className="text-sm font-medium text-text-secondary" htmlFor="illustration-picker">
            Choose an illustration
          </label>
          <select
            className="h-10 rounded-md border border-border-primary bg-bg-primary px-3 text-sm text-text-primary"
            id="illustration-picker"
            onChange={(event) => choose(event.currentTarget.value as IllustrationName)}
            value={selectedName}
          >
            {illustrations.map((item) => <option key={item.name} value={item.name}>{item.label}</option>)}
          </select>

          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-text-tertiary">Available illustrations</p>
          <div className="grid grid-cols-2 gap-2">
            {illustrations.map((item) => (
              <button
                aria-pressed={selectedName === item.name}
                className={`flex min-h-24 flex-col items-center justify-center gap-1 rounded-md border p-2 text-xs ${selectedName === item.name ? "border-brand-600 bg-bg-brand-secondary text-text-primary" : "border-border-secondary bg-bg-primary text-text-secondary"}`}
                key={item.name}
                onClick={() => choose(item.name)}
                type="button"
              >
                <Illustration aria-hidden="true" name={item.name} size="sm" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: "Display/Illustration",
  component: Illustration,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { name: "box", size: "lg" },
  argTypes: {
    name: {
      control: "select",
      options: illustrations.map((item) => item.name),
      description: "Select the illustration to render.",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"] satisfies IllustrationSize[],
    },
  },
} satisfies Meta<typeof Illustration>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <IllustrationGallery {...args} />,
};
