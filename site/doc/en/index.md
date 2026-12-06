# WebC

Minimalist functional cross-platform components for Web and Lynx, zero-runtime-overhead compile-time i18n, and a static HTML + dynamic islands site engine.

## Core Design

- Zero runtime framework coupling: components export only pure functions `(dom, ...args) => unmount`, driving Web DOM and Lynx Element PAPI in sync via fine-grained `$` primitives
- Compile-time `$i18n` macro: at build time, multi-language strings are compiled directly into numbered slots and on-demand sharded language packs, eliminating scattered closure overhead
- Zero-dependency distribution chain: `webc dl` and `webc pub` generate component source code that requires no npm install — importable directly via browser ESM URLs or usable via local copy
- Static-first, dynamic islands (SSG + Islands): core docs, navigation, component catalog, and MathML formulas are emitted as complete semantic HTML at build time; search, language switching, code copying, and component sandbox are progressively enhanced by lightweight islands

> [!TIP]
> Run `bun dev` in the terminal to live-preview this site at `http://127.0.0.1:3000`, with hot reload for `.md`, `.pug`, and `.nt`.

## Quick Start

```sh
bun dev
bun site --ext .html --preview
```
