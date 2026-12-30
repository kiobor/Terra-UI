# Terra UI

An accessible, open-source React design system built with Tailwind CSS.

[![npm version](https://img.shields.io/npm/v/terra-ui-react)](https://www.npmjs.com/package/terra-ui-react)

**[Try the components in Storybook](https://kiobor.github.io/Terra-UI/)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/overview-dark.png">
  <img alt="Terra UI components together: a settings form, an approval request from an AI agent, two figures, a bar chart and a success message." src="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/overview-light.png">
</picture>

License: [MIT](LICENSE)

## Installation

```bash
npm install terra-ui-react
```

It needs React 18 or later. Until 1.0, minor versions may change the API: see the [changelog](CHANGELOG.md).

## Quick Start

```tsx
import { Button, Input, Card } from "terra-ui-react";
import "terra-ui-react/styles.css";

function App() {
  return (
    <Card>
      <Button variant="primary">Get Started</Button>
    </Card>
  );
}
```

The theme follows the system preference; force it with `data-theme="light"` or `"dark"` on `<html>`. On a nested element it applies too, but dialogs render in `body` and take the page theme.
Fonts are not bundled: load Instrument Sans, Bricolage Grotesque and JetBrains Mono, or the system fallbacks are used.

## Styles

- `terra-ui-react/styles.css` is a complete stylesheet for apps without Tailwind. It includes Tailwind's reset, `body` colors and font, and a global reduced-motion rule.
- Apps already on Tailwind 4 should use `@import "tailwindcss"; @import "terra-ui-react/theme.css";` instead.
- The package entry is a client module. In React Server Components, read tokens from `terra-ui-react/tokens`; the `*Variants` helpers can only be called from client components.

## Preview

### Forms

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/forms-dark.png">
  <img alt="A contact form with an error under the email field, next to a preferences form with selects, radio buttons, a checkbox and a switch." src="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/forms-light.png">
</picture>

### Data

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/data-dark.png">
  <img alt="A sortable table of sample projects with status badges, two figures, a line chart with a text summary and a success message." src="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/data-light.png">
</picture>

### AI interfaces

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/ai-dark.png">
  <img alt="An approval request before publishing, a response being generated with a stop button, two tool calls with their status, and a cost meter close to its budget." src="https://raw.githubusercontent.com/kiobor/Terra-UI/main/docs/images/ai-light.png">
</picture>

## Components

| Component | Description |
|-----------|-------------|
| Accordion | Collapsible content sections |
| Alert | Inline message with optional live announcement |
| AlertDialog | Confirmation dialog, WAI-ARIA alertdialog pattern |
| ApprovalGate | Human approval before an irreversible action (AI interfaces) |
| Avatar | User profile image with fallback |
| Badge | Status indicator labels |
| BarChart | Bar chart with text summary and data table |
| Breadcrumb | Hierarchical navigation |
| Button | Interactive trigger element |
| Card | Content container with sections |
| Checkbox | Native checkbox with indeterminate state |
| Combobox | Filterable list, WAI-ARIA combobox pattern |
| CostMeter | Token and cost usage against a budget (AI interfaces) |
| DataTable | Sortable table with row selection |
| DiffViewer | Accessible unified diff (AI interfaces) |
| Drawer | Modal side panel |
| Field | Label, hint and error wiring for a control |
| Input | Text input field |
| Label | Form field label |
| LineChart | Line chart with text summary and data table |
| Menu | Menu button, WAI-ARIA menu pattern |
| Modal | Dialog overlay with focus trap |
| Pagination | Page navigation |
| Popover | Non-modal disclosure dialog |
| Progress | Determinate and indeterminate progress bar |
| RadioGroup | Native radio group with legend |
| Select | Dropdown selection |
| Skeleton | Decorative loading placeholder |
| Spinner | Loading indicator |
| StatTile | Labelled value with context, for dashboards |
| StreamingText | Incremental text with stop control (AI interfaces) |
| Switch | Toggle control |
| Tabs | Tabbed content navigation |
| Textarea | Multi-line text input |
| Toast | Notification messages |
| ToolCall | Agent tool call status with input and output (AI interfaces) |
| Tooltip | Contextual information popup |

## Accessibility

Evidence per component, with known gaps: [docs/accessibility.md](docs/accessibility.md) (Italian). No conformance is claimed.

## Features

- 37 React components
- Automated checks: vitest-axe, Storybook a11y and Playwright keyboard tests
- Manual screen reader checks: see [checklist](docs/screen-reader-checklist.md) (Orca on Linux, NVDA on Windows; known issues listed there)
- Built with Tailwind CSS 4 + CVA
- Full TypeScript support
- Light and dark themes from layered design tokens, WCAG contrast checked at build time
- Keyboard navigation
- Tree-shakeable ESM build (checked at build time), plus CJS

## Documentation

- [Storybook online](https://kiobor.github.io/Terra-UI/), or `npm run storybook` locally
- `npm run build && npm run preview` regenerates the images in this README

## Development

```bash
git clone https://github.com/kiobor/Terra-UI.git
cd Terra-UI
npm install
npm run dev          # watch mode
npm run storybook    # component playground
```

## Testing

```bash
npm test             # run all tests
npm run test:watch   # watch mode
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for development setup and guidelines.

## License

MIT - see [LICENSE](./LICENSE)
