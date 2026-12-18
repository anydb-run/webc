# markdown – reglulaus stöðumaskína-Markdown-greiningarforrit

Hreinn JS-stöðumaskína sem greinir og þýðir CommonMark / GFM / Frontmatter / Math Markdown í HTML. Kjarnagreiningin notar engar reglulegar úttrykkir. Innbyggður XSS-öryggissía virkar sámmæri í vafra og á þjónu, og `ui/math` er innlögð örugðin þegar þörf er á að sýna stærðfræðijöfnur.

## Notkun

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// Ósamstillt sýn: ui/math og WOFF2-letrið eru aðeins hlaðin þegar stærðfræðijöfnur greinast
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// Samstillt greining og sýn
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## Eiginleikar

- Reglulaus stöðumaskína byggð eingöngu á stafgreiningu, samhæf við vafra, Node og Bun
- Styður Frontmatter (þekkja aðeins `tag`, `date`, `author` og `publish`; öll má sleppa; `tag: #a #b` eða listaskrift, síður með `publish: false` eru slepptar beint við smíði, og aðeins fyrsta H1 er tekið sem fyrirsögn), GFM-töflur, verkefnakassar, GitHub Alert-bækistöðvar og tilvísunarpunktar fyrir fyrirsagnir í efnisyfirliti
- Innbyggður stöðumaskína XSS-sía (sámmæri í vafra og á þjónu) sem hindrar `javascript:`, `vbscript:`, `data:`-fæli sem ekki eru myndir og hættulegar merkingar/atburði
- Aðgreinir sjálfkrafa verð `$100` frá jöfnum í texta `$E=mc^2$` / `$$...$$` og innleiðir `../math/_.js` þegar þörf krefur
