# Markdown-parser med null-regulær tilstandsmaskin

Parser og HTML-kompilar for CommonMark / GFM / Frontmatter / Math Markdown, implementert med rein JS-tilstandsmaskin. Kjernekoden for parsing inneheld null regulære uttrykk. Innebygd isomorf HTML-tryggleiksfiltrering, og `ui/math` blir dynamisk importert ved behov for å rendre formlar.

## Bruk

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` og `toHtml(md_text, opt)` deler same visingsinnstillingar. Kvar gong `mdOptions()` blir kalla, blir det oppretta ein ny, sjølvstendig instans.

- `setBreaks`, `setStripH1`, `setHeadingIds` og `setExtBlank` styrer høvesvis linjeskift, fjerning av første nivå av overskrift, generering av overskrift-ID-ar og opning av eksterne lenkjer i nytt vindauge.
- `setPrefix(href_prefix, src_prefix = '')` set prefiksen for lenkjer og ressursar på éin gong. Når ressursprefiksen er tom, blir lenkeprefiksen brukt på nytt.
- `setHrefResolve(resolve)` set ein tilpassa funksjon for å løyse lenkjer. Signaturen er `resolve(raw, is_img)`, der `is_img` skil biletabadar frå andre lenkjer. Dersom funksjonen returnerer ein ikkje-tom streng, blir denne prioritert. Dersom han returnerer null, fall han tilbake til prefikssetjing.
- `setMathRender(render)` set inn ein funksjon for vising av matematiske uttrykk. Signaturen er `render(tex, display)`, der `display` er sant når det skal visast eit blokkbasert uttrykk. Dersom funksjonen utelatast, blir standard MathML returnert.
- `setMathFont(url)` spesifiserer stilarket for skrifttypen som skal lastast ved asynkron vising. Ei tom streng slår av denne lastinga.
- `parse(md_text = '')` returnerer eit blokkbasert AST, `meta` og `has_math`. `mdBrief(md_text = '')` returnerer `[title, body, meta]`. `render(md_text = '', opt?)` og `toHtml(md_text = '', opt?)` returnerer `{ html, title, desc, toc_li, meta, has_math }`.

## Funksjonar

- Null-regulær, teiknbasert tilstandsmaskin, kompatibel med nettlesarar, Node og Bun
- Støtter Frontmatter (gjenkjenner berre `tag`, `date`, `author` og `publish`, alle kan utlatas; `tag` støtter `#a #b` eller listeformat; sider merkt `publish: false` visast som utkast i utviklingsmodus og hoppast over ved produksjonsbygging; tittelen tek berre den første H1), GFM-tabellar, avkrysningsboksar for oppgåver, GitHub Alert-sitatavsnitt, TOC med tittelanker
- Innebygd isomorf tilstandsmaskin for XSS-filtrering (blokkerer `javascript:`, `vbscript:`, ikkje-bilete `data:` og farlege taggar/hendingar)
- Skil automatisk mellom prisar som `$100` og inline-formlar som `$E=mc^2$` / `$$...$$`, og importerer dynamisk `../math/_.js` ved behov
