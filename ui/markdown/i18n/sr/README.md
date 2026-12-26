# Markdown parser sa stanama bez regularnih izraza

Parser i HTML kompajler za CommonMark / GFM / Frontmatter / Math Markdown, implementiran pomoću stanama u čistom JS-u. Osnovni kod za parsiranje ne koristi regularne izraze, ugrađen je izomorfni filter za bezbednost HTML-a, a modul `ui/math` se dinamički uvozi po potrebi za renderovanje formula.

## Upotreba

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` и `toHtml(md_text, opt)` деле опције рендеровања. Сваки позив `mdOptions()` креира засебну инстанцу.

- `setBreaks`, `setStripH1`, `setHeadingIds` i `setExtBlank` respektivno kontrolisu prelom retka, uklanjanje naslova prvog nivoa, generisanje ID-jeva naslova i otvaranje spoljašnjih linkova u novom prozoru.
- `setPrefix(href_prefix, src_prefix = '')` jednim pozivom postavlja prefikse za linkove i resurse; kada je prefiks za resurse prazan, koristi se prefiks za linkove.
- `setHrefResolve(resolve)` Поставља прилагођену функцију за разрешавање линкова, са сигнатуром `resolve(raw, is_img)`, где `is_img` разликује адресе слика. Када се врати непразан низ, он се користи као приоритет; када се врати празна вредност, враћа се на спајање са префиксом.
- `setMathRender(render)` убацује функцију за рендеровање формула, са сигнатуром `render(tex, display)`, где се при вредности `display` као истинитој рендерирају формуле на засебном реду. Ако се изостави, враћа се подразумевани MathML.
- `setMathFont(url)` задаёт таблицу стилей шрифта, загружаемую при асинхронном рендеринге; пустая строка отключает загрузку.
- `parse(md_text = '')` враћа AST на нивоу блокова, `meta` и `has_math`. `mdBrief(md_text = '')` враћа `[title, body, meta]`. `render(md_text = '', opt?)` и `toHtml(md_text = '', opt?)` враћају `{ html, title, desc, toc_li, meta, has_math }`.

## Karakteristike

- Čista stanama zasnovana na znakovima, bez regularnih izraza, kompatibilna sa pregledačima, Node-om i Bun-om
- Подржава се Frontmatter (препознају се само `tag`, `date`, `author` и `publish`; сви су опционални; `tag` подржава облик `#a #b` или списак; странице означене са `publish: false` у режиму развоја се прегледају као нацрт, а при изградњи за објављивање се прескачу; за наслов се користи само први H1), GFM табеле, кућице за задатке, GitHub alert цитатни блокови, TOC са sidrima наслова
- Ugrađen izomorfni filter XSS-a pomoću stanama (blokira `javascript:`, `vbscript:`, `data:` linkove koji nisu slike, kao i opasne tagove i događaje)
- Automatski razlikuje cenu `$100` od inline formule `$E=mc^2$` / `$$...$$` i dinamički uvozi `../math/_.js` po potrebi
