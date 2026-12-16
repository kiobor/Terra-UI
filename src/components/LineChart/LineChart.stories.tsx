import type { Meta, StoryObj } from "@storybook/react-vite";
import { LineChart } from "./LineChart";

const meta: Meta<typeof LineChart> = {
  title: "Components/LineChart",
  component: LineChart,
};

export default meta;
type Story = StoryObj<typeof LineChart>;

export const Default: Story = {
  args: {
    title: "Sample tasks closed per week",
    summary: "The team closed 31 tasks in six weeks, with a peak of 9 in week 5.",
    categoryLabel: "Week",
    valueLabel: "Tasks closed",
    data: [
      { label: "Week 1", value: 3 },
      { label: "Week 2", value: 5 },
      { label: "Week 3", value: 4 },
      { label: "Week 4", value: 6 },
      { label: "Week 5", value: 9 },
      { label: "Week 6", value: 4 },
    ],
  },
};

export const SinglePoint: Story = {
  args: {
    ...Default.args,
    title: "Sample with one point",
    summary: "Only one week of data so far.",
    data: [{ label: "Week 1", value: 3 }],
  },
};
