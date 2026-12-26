# Parser Markdown a stati senza espressioni regolari

Parser e compilatore HTML per CommonMark / GFM / Frontmatter / Math Markdown implementati con una macchina a stati in JS puro. Il codice di parsing principale non contiene espressioni regolari, integra un filtro di sicurezza HTML isomorfo e importa dinamicamente `ui/math` per il rendering delle formule quando necessario.

## Utilizzo

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` e `toHtml(md_text, opt)` condividono le opzioni di rendering. Ogni chiamata a `mdOptions()` crea un'istanza indipendente.

- `setBreaks`, `setStripH1`, `setHeadingIds` e `setExtBlank` controllano rispettivamente le interruzioni di riga, la rimozione dei titoli di primo livello, la generazione degli ID dei titoli e l'apertura dei link esterni in una nuova finestra.
- `setPrefix(href_prefix, src_prefix = '')` imposta in un'unica operazione i prefissi per link e risorse; se il prefisso risorse è vuoto, viene riutilizzato il prefisso link.
- `setHrefResolve(resolve)` imposta una funzione di risoluzione personalizzata per i link, con firma `resolve(raw, is_img)`; `is_img` distingue gli indirizzi delle immagini. Se restituisce una stringa non vuota, questa ha la precedenza; se restituisce un valore nullo, si ricorre alla concatenazione con i prefissi.
- `setMathRender(render)` inietta una funzione di rendering per le formule, con firma `render(tex, display)`; quando `display` è true, si renderizzano formule a blocco. Se omessa, restituisce il MathML predefinito.
- `setMathFont(url)` specifica il foglio di stile dei caratteri da caricare durante il rendering asincrono; una stringa vuota disabilita il caricamento.
- `parse(md_text = '')` restituisce l'AST a blocchi, `meta` e `has_math`. `mdBrief(md_text = '')` restituisce `[title, body, meta]`. `render(md_text = '', opt?)` e `toHtml(md_text = '', opt?)` restituiscono `{ html, title, desc, toc_li, meta, has_math }`.

## Caratteristiche

- Macchina a stati basata su caratteri senza espressioni regolari, compatibile con browser, Node e Bun
- Supporto per il Frontmatter (riconosce solo `tag`, `date`, `author`, `publish`, tutti opzionali; `tag` supporta la notazione `#a #b` o l'elenco; le pagine contrassegnate come `publish: false` vengono trattate come bozze in anteprima in modalità di sviluppo e saltate nella build di rilascio; il titolo corrisponde solo al primo H1), tabelle GFM, caselle di controllo per i task, blocchi di citazione GitHub Alert, TOC con ancore sui titoli
- Filtro XSS isomorfo integrato tramite macchina a stati (intercetta `javascript:`, `vbscript:`, `data:` non relativi a immagini e tag/eventi pericolosi)
- Distingue automaticamente tra prezzi come `$100` e formule inline come `$E=mc^2$` / `$$...$$`, importando dinamicamente `../math/_.js` quando necessario
