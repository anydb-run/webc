# math : conversion légère de LaTeX en MathML natif et chargement à la demande des polices

Analyseur de formules mathématiques LaTeX et compilateur en MathML natif, entièrement en JS et sans dépendance, intégrant une police Latin Modern Math WOFF2 auto-hébergée ainsi qu'un outil d'injection à la demande.

## Utilisation

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Injection côté client de @font-face et des styles de composition
mathFontEnsure()

// Pour la génération de sites statiques (SSG), les balises d'en-tête ne sont injectées que sur les pages contenant des formules
const head_tags = mathHeadHtml('/font/math.woff2')
```

## Fonctionnalités

- La compilation lexicale et par AST génère en sortie du `<math>`, de `semantics` et de `<annotation encoding="application/x-tex">` natifs
- Prend en charge les exposants et indices, les fractions, les racines, les matrices, `cases`, `align`, les lettres grecques et les opérateurs du calcul infinitésimal
- Police auto-hébergée `font/math.woff2` (Latin Modern Math), chargée dynamiquement à la demande via `ui/markdown` ; les pages sans formules n'entraînent aucune surcharge liée aux polices ou aux scripts
