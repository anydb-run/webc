# mermaid lightweight flowchart renderer

Zero-dependency, pure-function, tree-shakeable Mermaid flowchart-to-SVG component loaded lazily by `ui/Md` only when a page contains `mermaid` code blocks.

## Usage

```js
import mermaid, { isFlowchart } from '@webc.site/ui/mermaid.js'

if (isFlowchart(src)) {
  const svg = mermaid(src)
}
```

## Features

- Zero runtime dependencies and zero DOM dependencies; runs synchronously in both browsers and SSR
- Modular split so importing `isFlowchart` alone pulls in zero parser or layout code
- Supports `TD`, `TB`, `BT`, `LR`, and `RL` directions plus nested `subgraph` local directions
- Supports rectangle, rounded, stadium, cylinder, diamond, circle, and subroutine shapes plus solid, dashed, thick, and bidirectional edges
- Inline geometric arrowheads prevent `<defs>` ID collisions across multiple diagrams on one page
- Adapts to site theme tokens (`--c-txt`, `--c-sub`, `--c-main`, `--mmd-*`) via CSS variables and `color-mix()`
- Strictly sanitizes `style` and `classDef` declarations against unsafe CSS and HTML injection
