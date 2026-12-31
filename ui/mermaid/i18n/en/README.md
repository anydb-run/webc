# Convert Mermaid Flowcharts to SVG

In the demo area, switch between the cache branch, failure retry, and service groups; edit the source code to preview. Each example retains its modifications independently; clicking "Restore Example" resets only the current example.

Both browsers and servers can generate flowcharts directly without accessing page elements. The `Md` Markdown component loads the renderer only when it encounters a `mermaid` code block.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Access Layer"]
    direction LR
    A["Gateway<br>9000"] --> B["Service"]
  end
  B ==>|Write| C[("Storage")]*)`
```

- `mermaid(src)` returns an SVG string synchronously. If the chart type is unsupported or contains no nodes, it returns an empty string, and `Md` retains the original code block.
- `isFlowchart(src)` checks only for `flowchart` or `graph` declarations. When imported standalone, it does not load layout or rendering code.
- To read node coordinates, call `parseFlow(src)`, `layoutGraph(parsed)`, and `renderSvg(layout)` in sequence. If parsing fails, `parseFlow` returns `null`.

## Layout

- Supports `TD`, `TB`, `BT`, `LR`, and `RL`. Nested groups can specify their own direction using `direction`.
- Group titles appear above the border, with a short line on the left aligned to the border. Cross-layer connections route around the outer side of intermediate layers. On narrow screens, horizontal scrolling is available within the `Md` diagram.
- Spaces on either side of a connection can be omitted, as in `A-->B`. Use `A & B --> C` to merge branches, and `A -.->|Retry| A` to draw a self-loop.
- Nodes can be split across lines using `<br>`, `\n`, or a line break within quotes. The first line displays the name; subsequent lines show descriptions in a smaller font.
- Supports rectangles, rounded rectangles, capsules, cylinders, diamonds, circles, and subflow nodes, as well as solid, dashed, and thick lines, and bidirectional arrows.

Nodes can also be written as `A@{ shape: cyl, label: "数据库" }`. Unsupported shapes render their label in a rectangle. Connections may carry numbers; animations and custom curves are not yet handled.

## Extensions and Validation

- When adding node syntax, register the start/end delimiters and shape names in the shape table in `node.js`. Place longer start delimiters before shorter ones—for example, match `[[` before `[`.
- `scan.js` locates the boundaries of statements, attributes, and labels. Commas, semicolons, and line breaks inside quotes are preserved; parentheses in attribute values can be nested. Styles are still validated separately by `style.js`.
- `rank.js` traverses nodes with an explicit stack, removing back edges and duplicate edges only when computing levels. `route.js` assigns ports based on the original connections and samples curves only when a connection label is present in the diagram.
- After modifying syntax or layout, run `bun test test/mermaid.test.js test/dist.test.js` to check diagram structure, coordinates, and on-demand import size. Use the page demo to recheck branches, self-loops, and groups.

## Color Scheme

The outermost group and connection labels are transparent, nested groups are light gray, and nodes have a white background. Connections break at the label borders to avoid crossing text. No shadows are used by default.

- `--mmd-border` uniformly controls the borders of groups and nodes.
- `--mmd-accent` controls the title line, thick lines, and their labels, defaulting to the site's primary color `--c-main`. `--mmd-line` controls regular connections.
- `--mmd-fg` and `--mmd-sub` control the primary and secondary text, respectively. Connection labels use semi-bold text, with borders matching the text color and line widths set according to text stroke thickness. Thick-line labels use the primary color, while regular labels use the secondary text color.
- `--mmd-group` controls the background color of nested groups, and `--mmd-card` controls the background color of nodes. `--mmd-node` can override the node background color.
- Node color schemes specified with `style` or `classDef` in the diagram take precedence over the default styles.
