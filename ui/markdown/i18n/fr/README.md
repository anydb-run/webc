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

- Machine à états à caractères purs sans regex, compatible navigateur, Node et Bun
- Prise en charge du Frontmatter (seuls `tag`, `date`, `author` et `publish` sont reconnus, tous peuvent être omis ; pour `tag: #a #b` ou une liste, les pages avec `publish: false` sont directement ignorées lors de la génération, et seul le premier H1 est utilisé comme titre), des tableaux GFM, des cases à cocher de tâches, des blocs de citation GitHub Alert et d'une table des matières avec ancres pour les titres.
- Filtre XSS isomorphe par machine à états intégré (intercepte `javascript:`, `vbscript:`, `data:` non image et les balises/événements dangereux)
- Distingue automatiquement les prix `$100` des formules en ligne `$E=mc^2$` / `$$...$$`, avec importation dynamique de `../math/_.js` à la demande
