# markdown – reglulaus stöðumaskína-Markdown-greiningarforrit

Hreinn JS-stöðumaskína sem greinir og þýðir CommonMark / GFM / Frontmatter / Math Markdown í HTML. Kjarnagreiningin notar engar reglulegar úttrykkir. Innbyggður XSS-öryggissía virkar sámmæri í vafra og á þjónu, og `ui/math` er innlögð örugðin þegar þörf er á að sýna stærðfræðijöfnur.

## Notkun

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` og `toHtml(md_text, opt)` deila sömu stillingum fyrir útvinnslu. Sérhver köllun á `mdOptions()` býr til sjálfstæðan instans.

- `setBreaks`, `setStripH1`, `setHeadingIds` og `setExtBlank` stjórna línubrotum, fjarlægingu fyrsta stigs fyrirsagna, gerð fyrirsagnaaukenna og opnun ytri tengla í nýjum glugga.
- `setPrefix(href_prefix, src_prefix = '')` stillir forskeyti tengla og auðlinda í einu lagi. Ef forskeyti auðlinda er autt er forskeyti tengla notað aftur.
- `setHrefResolve(resolve)` stillir sérsniðna virkni til að leysa tengla, með undirskriftinni `resolve(raw, is_img)`, þar sem `is_img` greinir á milli myndtengla. Ef hún skilar óauttu strengi er hann valinn fremur; ef hún skilar auttu gildi er aftur farið yfir í samsetningu forskeyta.
- `setMathRender(render)` setur inn virkni fyrir útvinnslu jafna, með undirskriftinni `render(tex, display)`, þar sem `display` er satt þegar um blokkjöfnur er að ræða. Ef hún er sleppt er sjálfgefna MathML skilað.
- `setMathFont(url)` tilgreinir leturgerðarstílsblað sem hlaðið er ósamhliða við útvinnslu; autt strengur slökkvar á hleðslunni.
- `parse(md_text = '')` skilar blokkar-AST, `meta` og `has_math`. `mdBrief(md_text = '')` skilar `[title, body, meta]`. `render(md_text = '', opt?)` og `toHtml(md_text = '', opt?)` skila `{ html, title, desc, toc_li, meta, has_math }`.

## Eiginleikar

- Reglulaus stöðumaskína byggð eingöngu á stafgreiningu, samhæf við vafra, Node og Bun
- Stuðningur við Frontmatter (aðeins `tag`, `date`, `author`, `publish` eru greind, öll valkvæð; `tag` styður `#a #b` eða listauppgerð; síður merktar sem `publish: false` eru sýndar sem útkast í þróunarrófi og sleppt við útgáfusögn; titill er tekinn aðeins úr fyrsta H1), GFM-taflar, vinnuafkráur, GitHub viðvörun-ýtingarblock, titilafrægi TOC
- Innbyggður stöðumaskína XSS-sía (sámmæri í vafra og á þjónu) sem hindrar `javascript:`, `vbscript:`, `data:`-fæli sem ekki eru myndir og hættulegar merkingar/atburði
- Aðgreinir sjálfkrafa verð `$100` frá jöfnum í texta `$E=mc^2$` / `$$...$$` og innleiðir `../math/_.js` þegar þörf krefur
