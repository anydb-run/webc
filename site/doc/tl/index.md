# WebC

Minimalist na functional Web component, zero runtime overhead na may compile-time multilingual, at static HTML + dynamic na Islands site cluster engine.

## Pangunahing Disenyo

- Walang runtime na framework coupling: ang mga component ay nag-e-export lamang ng purong function na `(dom, ...args) => unmount`, at direktang nagpapatakbo sa native DOM sa pamamagitan ng fine-grained na `$` primitive.
- Compile-time na `$i18n` macro: sa build stage, direktang kino-compile ang multilingual na teksto bilang mga numeric slot at on-demand na sharded language pack na may zero closure overhead.
- Zero-dependency na distribution chain: ang `webc dl` at `webc pub` ay bumubuo ng component source code na hindi nangangailangan ng npm installation, na maaaring direktang i-import sa browser gamit ang ESM URL o kopyahin nang lokal.
- Static-first, dynamic na Islands (SSG + Islands): ang mga core document, nabigasyon, direktoryo ng component, at MathML na formula ay direktang inilalabas bilang kumpletong semantic HTML sa build time; ang paghahanap, pagpapalit ng wika, pagkopya ng code, at component sandbox ay unti-unting pinapahusay ng mga magaan na Islands.

> [!TIP]
> Patakbuhin ang `bun dev` sa terminal para i-preview nang real-time ang site na ito sa `http://127.0.0.1:3000`, na may hot-reload support para sa `.md`, `.pug`, at `.nt`.

## Mabilis na Pagsisimula

```sh
bun dev
bun site --ext .html --preview
```
