# math : conversion légère de LaTeX en MathML natif et chargement à la demande des polices

Compile des formules LaTeX en MathML natif en JS pur. Partage la logique de scan de caractères, d'appariement des parenthèses et d'échappement de [scan](../../../scan/i18n/zh/README.md) avec [Markdown](../../../markdown/i18n/zh/README.md), sans dépendance à des parseurs tiers.

## Points d'intégration

L'appel minimal `mathml(tex)` renvoie la chaîne HTML d'une formule en ligne. Pour qu'elle occupe une ligne entière, passez `true` en second paramètre. Côté navigateur, utilisez `mathFontEnsure(url)` pour charger la police ; sur les pages statiques, `mathHeadHtml(url)` génère le contenu de l'en-tête.

## Utilisation

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Génération de site statique (SSG) : les balises d'en-tête ne sont injectées que sur les pages contenant des formules, selon la configuration site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Fonctionnalités

- Analyse et affiche chaque expression de plus haut niveau, en conservant le code source de la formule dans `<annotation encoding="application/x-tex">`
- Prend en charge les exposants et indices, les fractions, les racines, les matrices, `cases`, `align`, les lettres grecques et les opérateurs du calcul infinitésimal
- À l'importation du module, `18s@0.2.26/m.css` est chargé dynamiquement ; le site peut le remplacer via la configuration `math.font` de `site.nt`. Les pages sans formules n'entraînent aucune surcharge en polices ni en scripts.

## Paramètres et exports

- Export par défaut `mathml(tex, block = false)` : `tex` est le code source LaTeX ; si `block` est vrai, `display="block"` est ajouté. Renvoie une chaîne MathML natif.
- `mathFontEnsure(css_url = '', doc = globalThis.document)` : injecte la feuille de style de la police et les règles de mise en page de base dans le document ; renvoie `false` si `doc` est absent. La première injection renvoie `true` ; si la feuille existe déjà ou contient le même contenu, renvoie `false`. Un `css_url` différent met à jour l'adresse du lien existant.
- `mathHeadHtml(css_url = MATH_CSS_URL)` : génère les chaînes `<link data-webc-math>` et `<style data-webc-math>` en ligne à utiliser dans l'en-tête des pages statiques.
- Exporte les constantes `MATH_CSS`, `MATH_CSS_URL` et `MATH_FONT_FAMILY`, qui fournissent respectivement les règles de mise en page de base, l'adresse par défaut de la police et le nom de la famille de polices `m`.
