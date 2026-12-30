// Rigenera le immagini del README dai componenti compilati: npm run build && npm run preview
import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement as h, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { chromium } from "@playwright/test";
import * as T from "../dist/index.js";

const require = createRequire(import.meta.url);
const out = new URL("../docs/images/", import.meta.url).pathname;
const css = readFileSync(new URL("../dist/styles.css", import.meta.url), "utf8");
const fonts = [
  ["Instrument Sans Variable", "instrument-sans"],
  ["Bricolage Grotesque Variable", "bricolage-grotesque"],
  ["JetBrains Mono Variable", "jetbrains-mono"],
]
  .map(([family, name]) => {
    const file = require.resolve(
      `@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`,
    );
    return `@font-face{font-family:"${family}";font-weight:100 900;src:url(data:font/woff2;base64,${readFileSync(file, "base64")})}`;
  })
  .join("");

const noop = () => {};
const col = (...children) => h("div", { className: "col" }, ...children);
const panel = (...children) => h(T.Card, null, h("div", { className: "panel" }, ...children));
const row = (...children) => h("div", { className: "row" }, ...children);
const title = (text) => h(T.CardTitle, { as: "h2" }, text);

const email = (error) =>
  h(
    T.Field,
    { label: "Email", required: true, hint: "We only use it to send receipts.", error },
    h(T.Input, { type: "email", defaultValue: error ? "name@" : "name@example.com" }),
  );
const select = (label, option) =>
  h(T.Field, { label }, h(T.Select, null, h("option", null, option)));
const plan = h(T.RadioGroup, {
  label: "Plan",
  defaultValue: "pro",
  options: [
    { value: "free", label: "Free" },
    { value: "pro", label: "Pro" },
  ],
});
const reminders = row(
  h(T.Switch, { id: "reminders", defaultChecked: true }),
  h(T.Label, { htmlFor: "reminders" }, "Email reminders"),
);
const approval = h(T.ApprovalGate, {
  title: "Publish the new version?",
  description: "The agent wants to update the live site. Nothing changes until you decide.",
  onApprove: noop,
  onReject: noop,
});
const saved = h(T.Alert, { variant: "success", title: "Saved" }, "Your changes are live.");
const tasks = [3, 5, 4, 6, 9, 4].map((value, i) => ({ label: `Week ${i + 1}`, value }));
const bars = h(T.BarChart, {
  title: "Sample visits per day",
  summary: "Thursday had the most visits.",
  categoryLabel: "Day",
  valueLabel: "Visits",
  data: [
    { label: "Monday", value: 40 },
    { label: "Tuesday", value: 54 },
    { label: "Wednesday", value: 62 },
    { label: "Thursday", value: 95 },
  ],
});
const stats = row(
  h(T.StatTile, { label: "Active projects", value: 1, hint: "3 in total" }),
  h(T.StatTile, { label: "Open tasks", value: 9, hint: "2 in progress" }),
);
const projects = [
  { name: "Website", status: "Active", color: "success", tasks: 6 },
  { name: "Mobile app", status: "In review", color: "warning", tasks: 3 },
  { name: "Brand guide", status: "Draft", color: "default", tasks: 0 },
];

const scenes = {
  overview: [
    1100,
    col(
      panel(
        title("Project settings"),
        email(),
        select("Language", "English"),
        plan,
        reminders,
        row(h(T.Button, null, "Save changes"), h(T.Button, { variant: "ghost" }, "Cancel")),
      ),
      saved,
    ),
    col(approval, stats, panel(bars)),
  ],
  forms: [
    900,
    col(
      panel(
        title("Contact us"),
        email("Enter an email address, like name@example.com."),
        h(
          T.Field,
          { label: "Message", hint: "Up to 500 characters." },
          h(T.Textarea, { rows: 3, defaultValue: "Hello, I have a question about the Pro plan." }),
        ),
        row(h(T.Button, null, "Send"), h(T.Button, { variant: "secondary" }, "Save draft")),
      ),
    ),
    col(
      panel(
        title("Preferences"),
        select("Language", "English"),
        select("Time zone", "Central European Time"),
        plan,
        h(T.Checkbox, { label: "Send me a weekly summary", defaultChecked: true }),
        reminders,
      ),
    ),
  ],
  data: [
    900,
    col(
      panel(
        h(T.DataTable, {
          caption: "Sample projects",
          rows: projects,
          getRowId: (r) => r.name,
          columns: [
            { key: "name", header: "Project", value: (r) => r.name, sortable: true },
            {
              key: "status",
              header: "Status",
              value: (r) => r.status,
              render: (r) => h(T.Badge, { variant: "outline", color: r.color }, r.status),
            },
            { key: "tasks", header: "Tasks", value: (r) => r.tasks, sortable: true },
          ],
        }),
      ),
      stats,
    ),
    col(
      panel(
        h(T.LineChart, {
          title: "Sample tasks closed per week",
          summary: "The team closed 31 tasks in six weeks, with a peak of 9 in week 5.",
          categoryLabel: "Week",
          valueLabel: "Tasks closed",
          data: tasks,
        }),
      ),
      h(T.Alert, { variant: "success", title: "Report exported" }),
    ),
  ],
  ai: [
    900,
    col(
      approval,
      panel(
        h(T.StreamingText, {
          text: "I found three pages to update. I would start from the booking page, because it is the one people use most and its calendar",
          streaming: true,
          onStop: noop,
        }),
      ),
    ),
    col(
      h(T.ToolCall, { name: "search_docs", status: "success", input: "{}", output: "3 results" }),
      h(T.ToolCall, { name: "run_tests", status: "running", input: "{}" }),
      h(T.CostMeter, { tokens: 12500, cost: 0.85, budget: 1 }),
    ),
  ],
};

const html = (
  theme,
  width,
  columns,
) => `<!doctype html><html lang="en" data-theme="${theme}"><style>${css}${fonts}
body{width:${width}px;padding:32px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
.col{display:grid;grid-template-rows:1fr;gap:24px;min-width:0}.panel{display:grid;gap:20px;padding:24px}
.row{display:flex;gap:12px;align-items:center}.row>dl,.row>div{flex:1}</style>${columns}</html>`;

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
await Promise.all(
  Object.entries(scenes).flatMap(([name, [width, ...columns]]) =>
    ["light", "dark"].map(async (theme) => {
      const page = await browser.newPage({
        viewport: { width, height: 400 },
        deviceScaleFactor: 2,
        reducedMotion: "reduce",
      });
      await page.setContent(
        html(theme, width, renderToStaticMarkup(h(Fragment, null, ...columns))),
      );
      await page.evaluate(() => document.fonts.ready);
      await page.locator("body").screenshot({ path: `${out}${name}-${theme}.png` });
    }),
  ),
);
await browser.close();
