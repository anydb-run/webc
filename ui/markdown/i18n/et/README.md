# markdown nullregulaarse seisundimasina Markdowni parser

Puhta JS-i seisundimasina abil teostatud CommonMarki / GFM-i / Frontmatteri / matemaatilise Markdowni parser ja HTML-i kompileerija; põhiline parsimiskood ei kasuta regulaaravaldisi, sisemine isomorfne HTML-i turvafilter ning vajaduse korral dünaamiline `ui/math` import valemite kuvamiseks.

## Kasutamine

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asünkroonne renderdamine: `ui/math` ja WOFF2-kirjafondid laaditakse dünaamiliselt alles siis, kui avastatakse matemaatilisi valemeid
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Sünkroonne parsimine ja renderdamine
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Omadused

- Nullregulaarne, puhtalt sümboleid töötleva seisundimasina, ühilduv brauserite, Node'ga ja Buniga
- Toetab Frontmatterit, GFM-i tabeleid, ülesannete märkeruute, GitHubi Alert-tsiteeringuplokke ning pealkirjade ankruid ja sisukorda (TOC)
- Sisemine isomorfne seisundimasinaga XSS-filter (blokeerib `javascript:`, `vbscript:`, pildist erinevad `data:`-kaudsed ühendused ning ohtlikud sildid/sündmused)
- Eristab automaatselt hinda `$100` ja reasisesi valemeid `$E=mc^2$` / `$$...$$`; vajaduse korral impordib dünaamiliselt `../math/_.js`
