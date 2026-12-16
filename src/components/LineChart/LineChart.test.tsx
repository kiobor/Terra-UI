import { describe, it, expect } from "vitest";
import { axe } from "vitest-axe";
import { render, screen } from "@testing-library/react";
import { LineChart } from "./LineChart";

const base = {
  title: "Visits",
  summary: "Friday had the most visits.",
  categoryLabel: "Day",
  valueLabel: "Visits",
};
const data = [
  { label: "Thu", value: 4 },
  { label: "Fri", value: 9 },
  { label: "Sat", value: 0 },
];

describe("LineChart", () => {
  it("offers a summary and the data as a table", () => {
    render(<LineChart {...base} data={data} />);
    expect(screen.getByRole("figure", { name: "Visits" })).toHaveTextContent(
      "Friday had the most visits.",
    );
    expect(screen.getByRole("table", { hidden: true })).toHaveTextContent("Fri9");
  });

  it("hides the drawing from assistive technology", () => {
    const { container } = render(<LineChart {...base} data={data} />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<LineChart {...base} data={data} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("draws one point per datum and a line only from two points", () => {
    const { container, rerender } = render(<LineChart {...base} data={data} />);
    expect(container.querySelectorAll("circle")).toHaveLength(3);
    expect(container.querySelector("polyline")).not.toBeNull();
    rerender(<LineChart {...base} data={[data[0]]} />);
    expect(container.querySelectorAll("circle")).toHaveLength(1);
    expect(container.querySelector("polyline")).toBeNull();
  });

  it("does not break with no data or an all-zero series", async () => {
    const { container, rerender } = render(<LineChart {...base} data={[]} />);
    expect(container.querySelectorAll("circle")).toHaveLength(0);
    rerender(
      <LineChart
        {...base}
        data={[
          { label: "a", value: 0 },
          { label: "b", value: 0 },
        ]}
      />,
    );
    expect(container.querySelector("polyline")?.getAttribute("points")).not.toMatch(/NaN/);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("keeps the line visible in forced colors and allows duplicate labels", () => {
    const { container } = render(
      <LineChart
        {...base}
        data={[
          { label: "a", value: 1 },
          { label: "a", value: 2 },
        ]}
      />,
    );
    expect(container.querySelector("polyline")).toHaveClass("forced-colors:stroke-[CanvasText]");
    expect(container.querySelector("circle")).toHaveClass("forced-colors:fill-[CanvasText]");
    expect(screen.getAllByRole("row", { hidden: true })).toHaveLength(3);
  });
});
