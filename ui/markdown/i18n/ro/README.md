# Parser Markdown cu mașină de stări, fără expresii regulate

Parser CommonMark / GFM / Frontmatter / Math Markdown și compilator HTML, implementat printr-o mașină de stări pur JS. Codul de parsare principal nu folosește nicio expresie regulată, integrează un filtru de securitate HTML izomorf și importă dinamic, la nevoie, modulul `ui/math` pentru randarea ecuațiilor.

## Utilizare

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` și `toHtml(md_text, opt)` partajează aceleași opțiuni de randare. Fiecare apel la `mdOptions()` creează o instanță independentă.

- `setBreaks`, `setStripH1`, `setHeadingIds` și `setExtBlank` controlează respectiv întreruperea rândurilor, eliminarea titlurilor de nivel 1, generarea ID-urilor pentru titluri și deschiderea linkurilor externe într-o fereastră nouă.
- `setPrefix(href_prefix, src_prefix = '')` setează simultan prefixele pentru linkuri și resurse; dacă prefixul de resurse este gol, se reutilizează prefixul de linkuri.
- `setHrefResolve(resolve)` setează o funcție personalizată de rezolvare a linkurilor, cu semnătura `resolve(raw, is_img)`, unde `is_img` distinge adresele de imagini. Dacă returnează un șir non-gol, acesta este utilizat cu prioritate; dacă returnează o valoare goală, se revine la concatenarea cu prefixul.
- `setMathRender(render)` injectează o funcție de randare a ecuațiilor, cu semnătura `render(tex, display)`; când `display` este adevărat, se randează ecuații pe un bloc separat. Dacă este omisă, se returnează MathML implicit.
- `setMathFont(url)` specifică foaia de stil pentru fonturi încărcată asincron la randare; un șir gol dezactivează încărcarea.
- `parse(md_text = '')` returnează AST-ul pe blocuri, `meta` și `has_math`. `mdBrief(md_text = '')` returnează `[title, body, meta]`. `render(md_text = '', opt?)` și `toHtml(md_text = '', opt?)` returnează `{ html, title, desc, toc_li, meta, has_math }`.

## Caracteristici

- Mașină de stări pur, bazată pe caractere, fără expresii regulate, compatibilă cu browsere, Node și Bun
- Suportă Frontmatter (recunoaște doar `tag`, `date`, `author`, `publish`, toate opționale; `tag` acceptă `#a #b` sau notație de listă; paginile marcate cu `publish: false` sunt previzualizate ca schițe în modul de dezvoltare și omise la build-ul de publicare; titlul preia doar primul H1), tabele GFM, casete de bifare pentru sarcini, blocuri de citare GitHub Alert, TOC cu ancore de titlu
- Filtru XSS izomorf integrat, bazat pe mașină de stări (interceptează `javascript:`, `vbscript:`, `data:` care nu sunt imagini și tag-uri/evenimente periculoase)
- Distinge automat între prețuri precum `$100` și ecuații inline precum `$E=mc^2$` / `$$...$$`, importând dinamic, la nevoie, `../math/_.js`
