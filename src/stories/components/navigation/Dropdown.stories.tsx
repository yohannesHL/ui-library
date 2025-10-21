import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/action";
import { Dropdown } from "@/components/navigation";

const meta: Meta<any> = {
  title: "Navigation/Dropdown",
  component: Dropdown.Root,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dropdown.Root>
      <Button color="secondary">Account actions</Button>
      <Dropdown.Popover>
        <Dropdown.Menu aria-label="Account actions">
          <Dropdown.Item id="profile" label="View profile" />
          <Dropdown.Item id="settings" label="Settings" />
          <Dropdown.Item id="sign-out" label="Sign out" />
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown.Root>
  ),
};
