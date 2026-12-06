# Analyseur Markdown à machine à états sans expression régulière

Analyse et compilation Markdown (CommonMark / GFM / Frontmatter / Math) vers HTML, implémentées par une machine à états en JS pur, sans aucune expression régulière dans le code de parsing central, avec filtre de sécurité HTML isomorphe intégré et importation dynamique de `ui/math` à la demande pour le rendu des formules.

## Utilisation

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Rendu asynchrone : charge dynamiquement ui/math et les polices WOFF2 uniquement lorsqu'une formule mathématique est détectée
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Analyse et rendu synchrones
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Caractéristiques

- Machine à états par caractères sans aucune expression régulière, compatible Web, Node, Bun et Lynx MTS
- Prise en charge de Frontmatter, tables GFM, cases à cocher de tâches, blocs de citation Alert de GitHub et ancres de titres TOC
- Filtre XSS isomorphe par machine à états intégré (intercepte `javascript:`, `vbscript:`, `data:` non image et les balises/événements dangereux)
- Distingue automatiquement les prix `$100` des formules en ligne `$E=mc^2$` / `$$...$$`, avec importation dynamique de `../math/_.js` à la demande
