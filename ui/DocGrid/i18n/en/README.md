# Responsive document and page alignment layout skeleton

A pure-styles responsive grid system that reuses `Lg` layout tokens to provide `.PageW` maximum-width alignment containers, three-column document layouts (`.DocGrid`), and two-column demo layouts (`.Col2`).

## Usage Examples

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Style Class Descriptions

- `.PageW`: Reuses `--w-max` (default `1360px`) and `--pad-x` to maintain pixel-perfect horizontal alignment with `.Nav`.
- `.DocGrid`: Three columns fill `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`). On narrow screens, the right-side `.Toc` automatically collapses into a single column.
- `.DocGrid.NoSide`: Two-column layout when there is no left-side navigation.
- `.DocGrid.NoToc`: When no right-side table of contents is present, the right column is released, allowing the main content area to use the remaining width (supports combination with `.WideSide` and `.NoSide`).
- `.DocGrid.WideSide`: Widens the left column (`--w-side-wide`, suitable for timeline-card tables of contents). Collapses into a single column below `860px`.
- `.Col2`: Equal-width two-column container (used with `.Col` child columns). Collapses into a single column below `900px`.
