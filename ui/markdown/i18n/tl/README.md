# Zero-regex state machine Markdown parser

Isang CommonMark / GFM / Frontmatter / Math Markdown parser at HTML compiler na ipinatupad gamit ang purong JS state machine. Walang regex sa core parsing code, may built-in na isomorphic HTML security filter, at dinamikong ini-import ang `ui/math` para sa rendering ng mga formula kung kinakailangan.

## Paggamit

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` at `toHtml(md_text, opt)` ay gumagamit ng mga kaparehong opsyon sa pag-render. Sa bawat tawag sa `mdOptions()`, isang hiwalay na instance ang nililikha.

- Ang `setBreaks`, `setStripH1`, `setHeadingIds`, at `setExtBlank` ay kumokontrol, ayon sa pagkakasunod-sunod, ng pag-break ng linya, pag-alis ng heading level 1, pagbuo ng mga ID ng heading, at pagbukas ng mga external link sa bagong window.
- Itinatakda ng `setPrefix(href_prefix, src_prefix = '')` nang sabay ang mga prefix para sa link at resource. Kapag walang laman ang `src_prefix`, ginagamit muli ang link prefix.
- Itinatakda ng `setHrefResolve(resolve)` ang isang custom na function para sa pag-resolve ng link, na may signature na `resolve(raw, is_img)`; pinag-iiba ng `is_img` kung image address ito. Kapag ang ibinalik ay non-empty string, ito ang uunahing gamitin; kung null o empty, babalik sa pag-konekta gamit ang prefix.
- Ipinapasok ng `setMathRender(render)` ang isang function para sa pag-render ng formula, na may signature na `render(tex, display)`; kapag `display` ay true, nire-render nito ang block-level na formula. Kung hindi isasama, ibabalik ang default na MathML.
- Tinutukoy ng `setMathFont(url)` ang font stylesheet na i-load para sa asynchronous na pag-render; kung empty string, hindi na i-load ang font.
- Ang `parse(md_text = '')` ay nagbabalik ng block-level na AST, `meta`, at `has_math`. Ang `mdBrief(md_text = '')` ay nagbabalik ng `[title, body, meta]`. Ang `render(md_text = '', opt?)` at `toHtml(md_text = '', opt?)` ay nagbabalik ng `{ html, title, desc, toc_li, meta, has_math }`.

## Mga Tampok

- Zero-regex, purong character-based state machine; compatible sa browser, Node, at Bun
- Sumusuportahan ang Frontmatter (kilala lamang ang `tag`, `date`, `author`, `publish`; lahat ay opsyonal; ang `tag` ay sumusuporta sa format `#a #b` o sa listahan; ang mga pahina na may `publish: false` ay ipipakita bilang draft sa development mode at lilaktahan sa production build; ang pamagat ay hahabulin mula sa unang H1 lamang), GFM na talahanayan, task checkbox, GitHub Alert na quote block, at TOC na may heading anchors
- May built-in na isomorphic state machine XSS filter (haharangin ang `javascript:`, `vbscript:`, hindi-larawang `data:`, at mga mapanganib na tag/event)
- Awtomatikong kinikilala ang pagkakaiba ng presyong `$100` at inline na formula na `$E=mc^2$` / `$$...$$`, at dinamikong ini-import ang `../math/_.js` kung kinakailangan
