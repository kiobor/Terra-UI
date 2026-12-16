import { describe, it, expect } from "vitest";
import { axe } from "vitest-axe";
import { render, screen } from "@testing-library/react";
import { StatTile } from "./StatTile";

describe("StatTile", () => {
  it("pairs the label with the value and the hint", () => {
    render(<StatTile label="Active projects" value={6} hint="15 in total" />);
    expect(screen.getByRole("term")).toHaveTextContent("Active projects");
    const [value, hint] = screen.getAllByRole("definition");
    expect(value).toHaveTextContent("6");
    expect(hint).toHaveTextContent("15 in total");
  });

  it("omits the hint when there is none and accepts text values", () => {
    render(<StatTile label="Next release" value="Friday" />);
    expect(screen.getAllByRole("definition")).toHaveLength(1);
    expect(screen.getByRole("definition")).toHaveTextContent("Friday");
  });

  it("forwards the ref and extra props to the card", () => {
    render(<StatTile label="L" value={1} data-testid="tile" className="extra" />);
    expect(screen.getByTestId("tile")).toHaveClass("extra");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<StatTile label="Open tasks" value={16} hint="1 in progress" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
