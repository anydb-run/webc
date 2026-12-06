---
title: PAPI and CSS Normalization on Web and Lynx
date: 2026-11-25T09:00:00Z
---

# PAPI and CSS Normalization on Web and Lynx

WebC compiles the same component logic to the browser DOM and the Lynx MTS/BTS dual-thread runtimes through atomic primitives, automatically performing style pruning and i18n splitting at compile time.

## Key Cross-Platform Boundaries

- The browser side retains `backdrop-filter`, `list-style`, and micro-interaction state transitions to achieve a native liquid-glass aesthetic
- The Lynx side automatically strips properties and selectors exclusive to Web via the `lynxCss` plugin and expands shorthand rules
- Compile-time `$i18n` rewriting eliminates runtime dictionary concatenation overhead, enabling zero-refresh real-time language switching
