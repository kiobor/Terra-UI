import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatTile } from "./StatTile";

const meta: Meta<typeof StatTile> = {
  title: "Components/StatTile",
  component: StatTile,
};

export default meta;
type Story = StoryObj<typeof StatTile>;

export const Default: Story = {
  args: { label: "Active projects", value: 4, hint: "12 in total" },
};

export const WithoutHint: Story = {
  args: { label: "Open tasks", value: 9 },
};

export const Group: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <StatTile label="Active projects" value={4} hint="12 in total" />
      <StatTile label="Open tasks" value={9} hint="2 in progress" />
      <StatTile label="Hours this week" value="12.5" />
    </div>
  ),
};
