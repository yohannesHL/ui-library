import { useEffect, useState } from "react";
import type { ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Icon } from "@/components/icons";
import { iconGroups, iconNames } from "@/components/icons/Icon";
import type { IconGroup, IconName } from "@/components/icons/Icon";

const groups = Object.keys(iconGroups) as IconGroup[];
const groupFor = (name: IconName) => groups.find((group) => iconGroups[group].includes(name)) ?? "core";

function IconGallery({ name, colorful }: Pick<ComponentProps<typeof Icon>, "name" | "colorful">) {
  const [selectedName, setSelectedName] = useState(name);
  const [group, setGroup] = useState<IconGroup>(() => groupFor(name));
  const names = iconGroups[group];
  const activeName = names.includes(selectedName) ? selectedName : names[0] ?? "Dot";

  useEffect(() => {
    setSelectedName(name);
    setGroup(groupFor(name));
  }, [name]);

  const chooseName = (value: IconName) => {
    setSelectedName(value);
    setGroup(groupFor(value));
  };

  const chooseGroup = (value: IconGroup) => {
    setGroup(value);
    if (!iconGroups[value].includes(selectedName)) setSelectedName(iconGroups[value][0] ?? "Dot");
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-4 rounded-xl border border-border-secondary bg-bg-primary p-4 md:grid-cols-[minmax(0,1fr)_18rem]">
      <section className="flex min-h-80 flex-col items-center justify-center gap-5 rounded-lg bg-bg-secondary p-8 text-center">
        <div>
          <p className="text-sm text-text-tertiary">Selected icon</p>
          <h2 className="mt-1 text-lg font-semibold text-text-primary">{activeName}</h2>
        </div>
        <Icon name={activeName} colorful={colorful} aria-hidden="true" className="size-12" />
      </section>

      <section className="flex min-h-0 flex-col gap-3">
        <label className="text-sm font-medium text-text-secondary" htmlFor="icon-group-picker">
          Icon collection
        </label>
        <select
          className="h-10 rounded-md border border-border-primary bg-bg-primary px-3 text-sm text-text-primary"
          id="icon-group-picker"
          onChange={(event) => chooseGroup(event.currentTarget.value as IconGroup)}
          value={group}
        >
          {groups.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>

        <label className="text-sm font-medium text-text-secondary" htmlFor="icon-name-picker">
          Choose an icon
        </label>
        <select
          className="h-10 rounded-md border border-border-primary bg-bg-primary px-3 text-sm text-text-primary"
          id="icon-name-picker"
          onChange={(event) => chooseName(event.currentTarget.value as IconName)}
          value={activeName}
        >
          {names.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>

        <div className="grid max-h-72 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4 md:grid-cols-3">
          {names.map((item) => (
            <button
              aria-pressed={activeName === item}
              className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-md border p-2 text-xs ${activeName === item ? "border-brand-600 bg-bg-brand-secondary text-text-primary" : "border-border-secondary bg-bg-primary text-text-secondary"}`}
              key={item}
              onClick={() => chooseName(item)}
              type="button"
            >
              <Icon name={item} aria-hidden="true" className="size-6" />
              <span className="max-w-full truncate">{item}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: "Icons/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: { name: "GoogleLogo" },
  argTypes: {
    name: {
      control: "select",
      options: iconNames,
      description: "Choose an icon from the library.",
    },
    colorful: {
      control: "boolean",
      description: "Use original logo colors for supported brand marks.",
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <IconGallery name={args.name} colorful={args.colorful} />,
};
