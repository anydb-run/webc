# Analyseur Markdown à machine à états sans expression régulière

Analyse et compilation Markdown (CommonMark / GFM / Frontmatter / Math) vers HTML, implémentées par une machine à états en JS pur, sans aucune expression régulière dans le code de parsing central, avec filtre de sécurité HTML isomorphe intégré et importation dynamique de `ui/math` à la demande pour le rendu des formules.

## Utilisation

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` et `toHtml(md_text, opt)` partagent les mêmes options de rendu. Chaque appel à `mdOptions()` crée une instance indépendante.

- `setBreaks`, `setStripH1`, `setHeadingIds` et `setExtBlank` contrôlent respectivement les sauts de ligne, la suppression des titres de niveau 1, la génération d'ID de titre et l'ouverture des liens externes dans une nouvelle fenêtre.
- `setPrefix(href_prefix, src_prefix = '')` définit en une seule fois les préfixes des liens et des ressources ; si le préfixe des ressources est vide, celui des liens est réutilisé.
- `setHrefResolve(resolve)` définit une fonction personnalisée de résolution des liens, dont la signature est `resolve(raw, is_img)`. Le paramètre `is_img` permet de distinguer les adresses d'images. Si la fonction renvoie une chaîne non vide, celle-ci est utilisée en priorité ; si elle renvoie une valeur vide, le système revient à la concaténation avec les préfixes.
- `setMathRender(render)` injecte une fonction de rendu des formules, dont la signature est `render(tex, display)`. Lorsque `display` est vrai, les formules de bloc sont rendues. Si cette fonction n'est pas spécifiée, le MathML par défaut est renvoyé.
- `setMathFont(url)` spécifie la feuille de style de police chargée lors du rendu asynchrone. Une chaîne vide désactive ce chargement.
- `parse(md_text = '')` renvoie un AST de bloc, `meta` et `has_math`. `mdBrief(md_text = '')` renvoie `[title, body, meta]`. `render(md_text = '', opt?)` et `toHtml(md_text = '', opt?)` renvoient `{ html, title, desc, toc_li, meta, has_math }`.

## Caractéristiques

- Machine à états à caractères purs sans regex, compatible navigateur, Node et Bun
- Prend en charge le Frontmatter (reconnaît uniquement `tag`, `date`, `author`, `publish`, tous facultatifs ; `tag` accepte la syntaxe `#a #b` ou en liste ; les pages marquées `publish: false` sont prévisualisées comme brouillons en mode développement et ignorées lors du build de publication ; le titre ne retient que le premier H1), les tableaux GFM, les cases à cocher de tâches, les blocs de citation d'alerte GitHub, les TOC par ancres de titres
- Filtre XSS isomorphe par machine à états intégré (intercepte `javascript:`, `vbscript:`, `data:` non image et les balises/événements dangereux)
- Distingue automatiquement les prix `$100` des formules en ligne `$E=mc^2$` / `$$...$$`, avec importation dynamique de `../math/_.js` à la demande
