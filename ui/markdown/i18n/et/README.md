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
- Toetab frontmatterit (tunnistab ainult `tag`, `date`, `author` ja `publish`, mis kõik on valikulised; `tag: #a #b` või loendivorming, `publish: false` lehed jäetakse koostamise ajal vahele, pealkirjaks võetakse ainult esimene H1), GFM-tabeleid, ülesannete märkeruute, GitHub Alerti tsitaadiplokke ning pealkirjade ankrute põhjal tehtud sisukorda
- Sisemine isomorfne seisundimasinaga XSS-filter (blokeerib `javascript:`, `vbscript:`, pildist erinevad `data:`-kaudsed ühendused ning ohtlikud sildid/sündmused)
- Eristab automaatselt hinda `$100` ja reasisesi valemeid `$E=mc^2$` / `$$...$$`; vajaduse korral impordib dünaamiliselt `../math/_.js`
