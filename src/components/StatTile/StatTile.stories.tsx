import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatTile } from "./StatTile";

const meta: Meta<typeof StatTile> = {
  title: "Components/StatTile",
  component: StatTile,
};

export default meta;
type Story = StoryObj<typeof StatTile>;

export const Default: Story = {
  args: { label: "Active projects", value: 6, hint: "15 in total" },
};

export const WithoutHint: Story = {
  args: { label: "Open tasks", value: 16 },
};

export const Group: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <StatTile label="Active projects" value={6} hint="15 in total" />
      <StatTile label="Open tasks" value={16} hint="1 in progress" />
      <StatTile label="Hours this week" value="1.5" />
    </div>
  ),
};
