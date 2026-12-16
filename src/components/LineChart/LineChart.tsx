import React, { useId } from "react";
import { cn } from "../../lib/cn";

interface LineChartDatum {
  label: string;
  /** Valore non negativo. */
  value: number;
}

interface LineChartProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  /** Il messaggio del grafico in una frase: è l'alternativa testuale principale. */
  summary: string;
  /** Punti in ordine, una sola serie. */
  data: LineChartDatum[];
  categoryLabel: string;
  valueLabel: string;
  tableToggleLabel?: string;
}

const WIDTH = 400;
const HEIGHT = 140;
const PAD = 24;

/** Linea su una serie con riepilogo testuale e tabella dei dati. */
const LineChart = React.forwardRef<HTMLElement, LineChartProps>(
  (
    {
      title,
      summary,
      data,
      categoryLabel,
      valueLabel,
      tableToggleLabel = "Show data table",
      className,
      ...props
    },
    ref,
  ) => {
    const titleId = useId();
    const max = Math.max(1, ...data.map((d) => d.value));
    const x = (i: number) =>
      PAD + (data.length > 1 ? (i * (WIDTH - 2 * PAD)) / (data.length - 1) : (WIDTH - 2 * PAD) / 2);
    const y = (v: number) => HEIGHT - PAD - (Math.max(0, v) / max) * (HEIGHT - 2 * PAD);

    return (
      <figure
        ref={ref}
        aria-labelledby={titleId}
        className={cn("text-sm text-foreground", className)}
        {...props}
      >
        <figcaption>
          <span id={titleId} className="block font-display text-lg font-semibold">
            {title}
          </span>
          <span className="block text-muted-foreground">{summary}</span>
        </figcaption>
        <svg aria-hidden="true" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="mt-3 w-full">
          <line
            x1={PAD}
            x2={WIDTH - PAD}
            y1={HEIGHT - PAD}
            y2={HEIGHT - PAD}
            className="stroke-border-strong"
          />
          <text
            x={PAD - 6}
            y={y(max) + 4}
            textAnchor="end"
            className="fill-muted-foreground text-[10px]"
          >
            {max}
          </text>
          <text
            x={PAD - 6}
            y={HEIGHT - PAD + 4}
            textAnchor="end"
            className="fill-muted-foreground text-[10px]"
          >
            0
          </text>
          {data.length > 1 && (
            <polyline
              fill="none"
              strokeWidth="2"
              className="stroke-primary forced-colors:stroke-[CanvasText]"
              points={data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ")}
            />
          )}
          {data.map((d, i) => (
            <circle
              key={`${d.label}-${i}`}
              cx={x(i)}
              cy={y(d.value)}
              r="3.5"
              className="fill-primary forced-colors:fill-[CanvasText]"
            />
          ))}
        </svg>
        <details className="mt-3">
          <summary className="cursor-pointer rounded-sm py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {tableToggleLabel}
          </summary>
          <table className="mt-2 w-full text-left">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="p-2 font-medium">
                  {categoryLabel}
                </th>
                <th scope="col" className="p-2 font-medium">
                  {valueLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((d, i) => (
                <tr key={`${d.label}-${i}`} className="border-b border-border">
                  <th scope="row" className="p-2 font-normal">
                    {d.label}
                  </th>
                  <td className="p-2 tabular-nums">{d.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      </figure>
    );
  },
);
LineChart.displayName = "LineChart";

export { LineChart, type LineChartProps, type LineChartDatum };
