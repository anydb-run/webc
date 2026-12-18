# Responsive document and page alignment layout skeleton

A pure-styles responsive grid system that reuses `Lg` layout tokens to provide `.PageW` maximum-width alignment containers, three-column document layouts (`.DocGrid`), and two-column demo layouts (`.Col2`).

## Integration Essentials

Import the styles at the page entry point and place them into the existing nodes in the order of sidebar, main content, and TOC. Add `NoToc` to the container when there is no TOC, and `NoSide` when there is no sidebar. Breakpoint switching is handled by CSS, so the page does not need to register a window resize listener.

## Usage Examples

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Style Class Descriptions

- `.PageW`：Reuses `--w-max` (default `1360px`) and `--pad-x`, keeping pixel-perfect left-right alignment with `.Nav` (no further negative margin compensation is needed for sidebars or similar content).
- `.DocGrid` lets the body content take up the remaining width between the two sidebars. The sidebar is at most `236px` wide and the table of contents at most `216px`, each capped at `34%` and `24%` of the container width respectively. The right-hand `.Toc` is hidden at viewport widths of `1100px` or less, and the layout collapses to a single column at `760px` or less.
- `.DocGrid.NoSide`: Two-column layout when there is no left-side navigation.
- `.DocGrid.NoToc`: When no right-side table of contents is present, the right column is released, allowing the main content area to use the remaining width (supports combination with `.WideSide` and `.NoSide`).
- `.DocGrid.WideSide` raises the sidebar's maximum width to `252px`, which suits timeline cards. The table of contents is hidden at viewport widths of `1180px` or less, and the layout collapses to a single column at `860px` or less.
- `.Col2` uses Flex to make its two `.Col` child columns equal in width. At viewport widths of `900px` or less, the two columns stack vertically.
