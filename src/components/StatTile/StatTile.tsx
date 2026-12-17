import React from "react";
import { Card } from "../Card";

interface StatTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What the number measures. */
  label: string;
  value: string | number;
  /** Short context below the value (for example “15 in total”). */
  hint?: string;
}

/** Indicator with label, value and context: a description list, read as one unit. */
const StatTile = React.forwardRef<HTMLDivElement, StatTileProps>(
  ({ label, value, hint, className, ...props }, ref) => (
    <Card ref={ref} className={className} {...props}>
      <dl className="p-4">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="font-display text-3xl font-semibold">{value}</dd>
        {hint && <dd className="mt-1 text-xs text-muted-foreground">{hint}</dd>}
      </dl>
    </Card>
  ),
);
StatTile.displayName = "StatTile";

export { StatTile, type StatTileProps };
