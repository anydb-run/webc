---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Zero-Regex State Machine Markdown and On-Demand MathML Design

To control the initial bundle size and eliminate the backtracking overhead of complex regular expressions, we implement parsing in `ui/markdown` entirely based on a character-code state machine, and lazily load `ui/math` on demand when formulas are present.

## Core Pipeline

1. First-line scanning and Frontmatter key-value stripping, preserving the original document title and date metadata
2. The block-level state machine recognizes headings, GFM tables, task lists, GitHub Alert, and `$$...$$` formula blocks
3. Inline scanning recognizes backtick code, links, emphasis, and `$...$` inline formulas, and outputs the `has_math` flag
4. After XSS-safe sanitization strips dangerous tags and protocol attributes, `ui/math` is loaded on demand to dynamically fetch the `18s` math font stylesheet (configurable via `math.font` in `site.nt`)
