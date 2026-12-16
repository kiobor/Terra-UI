import React from "react";
import { Card } from "../Card";

interface StatTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Cosa misura il numero. */
  label: string;
  value: string | number;
  /** Contesto breve sotto il valore (per esempio «15 in totale»). */
  hint?: string;
}

/** Indicatore con etichetta, valore e contesto: una lista di descrizione, letta come un tutt'uno. */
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
