# math: conversione leggera da LaTeX a MathML nativo e caricamento font su richiesta

Compila formule LaTeX in MathML nativo usando JS puro. Condivide con [Markdown](../../../markdown/i18n/zh/README.md) la logica di scansione dei caratteri, abbinamento delle parentesi ed escape definita in [scan](../../../scan/i18n/zh/README.md), senza dipendenze da parser di terze parti.

## Punti chiave per l'integrazione

La chiamata minima `mathml(tex)` restituisce la stringa HTML di una formula inline. Per farla occupare una riga intera, passare `true` come secondo parametro. Sul lato browser è possibile usare `mathFontEnsure(url)` per caricare i font; per le pagine statiche, usare `mathHeadHtml(url)` per generare il contenuto dell'intestazione.

## Utilizzo

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Nella generazione di siti statici (SSG), i tag per l'intestazione vengono iniettati solo nelle pagine contenenti formule, in base alla configurazione `site.nt math.font`
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Caratteristiche

- Analizza ed emette singolarmente le espressioni di livello superiore, conservando il codice sorgente della formula all'interno di `<annotation encoding="application/x-tex">`
- Supporta apici e pedici, frazioni, radicali, matrici, `cases`, `align`, lettere greche e operatori di calcolo
- Al momento dell'importazione del modulo, carica automaticamente in modo dinamico `18s@0.2.26/m.css`. Il sito può sovrascrivere questa configurazione tramite `math.font` in `site.nt`; le pagine senza formule non comportano alcun carico di font o script

## Parametri ed esportazioni

- L'esportazione predefinita `mathml(tex, block = false)`: `tex` è il codice sorgente LaTeX; se `block` è true viene aggiunto `display="block"`. Restituisce una stringa MathML nativa.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: inietta nel documento il foglio di stile per i font e le regole di base per la composizione tipografica. Se manca `doc`, restituisce `false`. La prima iniezione restituisce `true`; se lo stile è già presente o ha lo stesso contenuto, restituisce `false`. Passare un `css_url` diverso aggiorna l'URL del collegamento esistente.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: genera le stringhe `<link data-webc-math>` e `<style data-webc-math>` inline da utilizzare nell'intestazione delle pagine statiche.
- Espone le costanti `MATH_CSS`, `MATH_CSS_URL` e `MATH_FONT_FAMILY`, che forniscono rispettivamente le regole di base per la composizione tipografica, l'URL predefinito del font e il nome della famiglia tipografica `m`.
