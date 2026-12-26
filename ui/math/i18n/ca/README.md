# math Conversió lleugera de LaTeX a MathML natiu i càrrega sota demanda de tipografies

Compileu fórmules LaTeX a MathML natiu amb JS pur. Comparteix amb [Markdown](../../../markdown/i18n/zh/README.md) la lògica d'escaneig de caràcters, emparellament de parèntesis i escapament de [scan](../../../scan/i18n/zh/README.md), sense dependències d'anàlisi de tercers.

## Punts d'integració

L'invocació mínima `mathml(tex)` retorna una cadena HTML d'una fórmula en línia. Si cal que ocupi una línia sencera, passeu `true` com a segon paràmetre. Al costat del navegador, es pot fer servir `mathFontEnsure(url)` per carregar el tipus de lletra; en pàgines estàtiques, `mathHeadHtml(url)` genera el contingut de la capçalera.

## Ús

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Generació de llocs estàtics (SSG): només s'injecten etiquetes de capçalera a les pàgines amb fórmules, segons la configuració de site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Característiques

- Analitza i genera les expressions de nivell superior individualment, conservant el codi font de la fórmula dins de `<annotation encoding="application/x-tex">`
- Compatibilitat amb superíndexs i subíndexs, fraccions, arrels, matrius, `cases`, `align`, lletres gregues i operadors de càlcul
- En importar el mòdul, es carrega dinàmicament i automàticament `18s@0.2.26/m.css`. El lloc pot anul·lar aquesta configuració mitjançant `math.font` de `site.nt`. Les pàgines sense fórmules tenen zero sobrecàrrega de tipus de lletra i scripts

## Paràmetres i exportacions

- Exportació per defecte `mathml(tex, block = false)`: `tex` és el codi font LaTeX; quan `block` és cert, s'afegeix `display="block"`; retorna una cadena MathML nativa.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: injecciona a la documentació la fulla d'estil del tipus de lletra i les regles bàsiques de disposició tipogràfica. Si falta `doc`, retorna `false`. La primera injecció retorna `true`; si ja existeix o hi ha un estil amb el mateix contingut, retorna `false`. Si es passa un `css_url` diferent, s'actualitza l'adreça de l'enllaç existent.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: genera les cadenes `<link data-webc-math>` i `<style data-webc-math>` en línia per a la capçalera de pàgines estàtiques.
- Exporta les constants `MATH_CSS`, `MATH_CSS_URL` i `MATH_FONT_FAMILY`, que proporcionen respectivament les regles bàsiques de disposició tipogràfica, l'adreça del tipus de lletra per defecte i el nom de la família tipogràfica `m`.
