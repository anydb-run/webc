# Markdown parser se stavovým automatem bez regulárních výrazů

Parser CommonMark / GFM / Frontmatter / Math Markdown a kompilátor HTML, implementovaný čistě pomocí stavového automatu v JS. Základní parser neobsahuje žádné regulární výrazy, integruje izomorfní bezpečnostní filtr HTML a podle potřeby dynamicky importuje `ui/math` pro vykreslování vzorců.

## Použití

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` a `toHtml(md_text, opt)` sdílejí stejné možnosti vykreslování. Každé volání `mdOptions()` vytváří nezávislou instanci.

- `setBreaks`, `setStripH1`, `setHeadingIds` a `setExtBlank` ovládají respektive řádkové zalomení, odstranění nadpisů úrovně 1, generování ID nadpisů a otevírání externích odkazů v novém okně.
- `setPrefix(href_prefix, src_prefix = '')` nastaví najednou předpony pro odkazy a zdroje; pokud je předpona zdrojů prázdná, použije se předpona odkazů.
- `setHrefResolve(resolve)` nastaví vlastní funkci pro rozlišování odkazů s podpisem `resolve(raw, is_img)`, kde `is_img` rozlišuje adresy obrázků. Pokud funkce vrátí neprázdný řetězec, použije se tento výsledek jako prioritní; pokud vrátí prázdnou hodnotu, použije se výchozí spojení s předponou.
- `setMathRender(render)` vloží funkci pro vykreslování vzorců s podpisem `render(tex, display)`, kde `display` určuje, zda se má vykreslit blokový vzorec. Při vynechání se vrátí výchozí MathML.
- `setMathFont(url)` určí tabulku stylů písma načítanou při asynchronním vykreslování; prázdný řetězec načítání zakáže.
- `parse(md_text = '')` vrátí blokové AST, `meta` a `has_math`. `mdBrief(md_text = '')` vrátí `[title, body, meta]`. `render(md_text = '', opt?)` a `toHtml(md_text = '', opt?)` vrátí `{ html, title, desc, toc_li, meta, has_math }`.

## Vlastnosti

- Čistý znakový stavový automat bez regulárních výrazů, kompatibilní s prohlížeči, Node i Bun
- Podpora Frontmatter (rozpoznávají se pouze `tag`, `date`, `author`, `publish`, všechny lze vynechat; `tag` podporuje zápis `#a #b` nebo seznam; stránky označené jako `publish: false` se v režimu vývoje zobrazují jako koncept, při produkčním sestavení se přeskočí; název se bere pouze z prvního H1), GFM tabulky, zaškrtávací políčka úloh, citace upozornění GitHub Alert, kotvy nadpisů TOC
- Integrovaný izomorfní stavový automat pro filtraci XSS (blokuje `javascript:`, `vbscript:`, neobrazové `data:` a nebezpečné tagy/události)
- Automaticky rozlišuje ceny `$100` od inline vzorců `$E=mc^2$` / `$$...$$` a podle potřeby dynamicky importuje `../math/_.js`
