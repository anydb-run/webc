# math: conversie ușoară de la LaTeX la MathML nativ și încărcare la cerere a fonturilor

Folosește JS pur pentru a compila formulele LaTeX în MathML nativ. Împarte logica de scanare a caracterelor, potrivire a parantezelor și escapare cu [Markdown](../../../markdown/i18n/zh/README.md) și [scan](../../../scan/i18n/zh/README.md), fără dependențe terțe de analiză.

## Puncte cheie de integrare

Apelul minim `mathml(tex)` returnează un șir HTML pentru formulele inline. Pentru a ocupa un rând separat, transmiteți `true` ca al doilea parametru. Pe partea de browser, folosiți `mathFontEnsure(url)` pentru a încărca fontul; pentru paginile statice, folosiți `mathHeadHtml(url)` pentru a genera conținutul de antet.

## Utilizare

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Generarea statică a site-ului (SSG) injectează etichetele de antet doar pe paginile care conțin formule, conform configurației site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Caracteristici

- Analizează și afișează pe rând expresiile de nivel superior, păstrând codul sursă al formulei în `<annotation encoding="application/x-tex">`
- Suport pentru indici și supra-indici, fracții, radicali, matrici, `cases`, `align`, litere grecești și operatori de calcul diferențial și integral
- La importarea modulului, se încarcă automat și dinamic `18s@0.2.26/m.css`. Site-ul poate suprascrie configurația prin `math.font` din `site.nt`; paginile fără formule nu implică niciun cost legat de fonturi sau scripturi

## Parametri și exporturi

- Exportul implicit `mathml(tex, block = false)`: `tex` este codul sursă LaTeX; dacă `block` este adevărat, se adaugă `display="block"`; se returnează un șir MathML nativ.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: injectează în document foaia de stil pentru font și regulile de bază pentru randare. Dacă `doc` lipsește, returnează `false`. Prima injectare returnează `true`; dacă elementul există deja sau conține deja același conținut de stil, returnează `false`. Transmiterea unui `css_url` diferit actualizează adresa legăturii existente.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: generează șirurile `<link data-webc-math>` și `<style data-webc-math>` inline folosite în antetul paginilor statice.
- Exportă constantele `MATH_CSS`, `MATH_CSS_URL` și `MATH_FONT_FAMILY`, care furnizează, respectiv, regulile de bază pentru randare, adresa implicită a fontului și numele familiei de fonturi `m`.
