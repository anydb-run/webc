# Markdown-parser med null-regulær tilstandsmaskin

Parser og HTML-kompilar for CommonMark / GFM / Frontmatter / Math Markdown, implementert med rein JS-tilstandsmaskin. Kjernekoden for parsing inneheld null regulære uttrykk. Innebygd isomorf HTML-tryggleiksfiltrering, og `ui/math` blir dynamisk importert ved behov for å rendre formlar.

## Bruk

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Asynkron rendering: ui/math og WOFF2-skrifttypar blir berre dynamisk lasta når det blir oppdaga matematiske formlar
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Synkron parsing og rendering
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Funksjonar

- Null-regulær, teiknbasert tilstandsmaskin, kompatibel med nettlesarar, Node og Bun
- Støttar Frontmatter (berre gjenkjenner `tag`, `date`, `author` og `publish`, som alle kan utelatast; `tag: #a #b` eller listeformat, sider med `publish: false` blir hoppa over under bygging, og berre den første H1-en blir brukt som tittel), GFM-tabellar, oppgåveavkryssingsfelt, GitHub Alert-sitattblokker og TOC med ankra for overskrifter
- Innebygd isomorf tilstandsmaskin for XSS-filtrering (blokkerer `javascript:`, `vbscript:`, ikkje-bilete `data:` og farlege taggar/hendingar)
- Skil automatisk mellom prisar som `$100` og inline-formlar som `$E=mc^2$` / `$$...$$`, og importerer dynamisk `../math/_.js` ved behov
