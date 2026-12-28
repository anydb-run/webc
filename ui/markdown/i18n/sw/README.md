# Mkaguzi wa Markdown wa Hali ya Sifuri ya Regex

Mkaguzi wa CommonMark / GFM / Frontmatter / Math Markdown na kizalishaji cha HTML uliojengwa kwa hali za JS safi; msimbo wa msingi wa uchanganuzi hauktumii regex hata kidogo, kina kichujio cha usalama cha HTML kilicho kote na huweka `ui/math` kwa njia ya kiotomatiki inapohitajika ili kuonyesha milinganyo.

## Matumizi

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` na `toHtml(md_text, opt)` zinatumia chaguzi za uchoraji zilezile. Kila mara `mdOptions()` inaitwa, huunda mfano tofauti.

- `setBreaks`, `setStripH1`, `setHeadingIds` na `setExtBlank` hudhibiti, mtawalia, kuvunja mistari, kuondoa vichwa vya kiwango cha kwanza, kutengeneza vitambulisho vya vichwa na kufungua viungo vya nje kwenye dirisha jipya.
- `setPrefix(href_prefix, src_prefix = '')` huweka viambishi vya viungo na vya rasilimali kwa wakati mmoja; ikiwa kiambishi cha rasilimali ni cha mtupu, hutumia kiambishi cha viungo.
- `setHrefResolve(resolve)` huweka utendaji wa kibinafsi wa kutatua viungo, wenye saini ya `resolve(raw, is_img)`, ambapo `is_img` hutofautisha anwani za picha. Ikiwa inarudisha mfuatano usio wa mtupu, mfuatano huo hutumiwa kwanza; ikiwa inarudisha thamani tupu, hutegemea muunganisho wa kiambishi.
- `setMathRender(render)` huingiza utendaji wa uchoraji wa fomula, wenye saini ya `render(tex, display)`, ambapo `display` ikiwa ni kweli, huchora fomula za kiwango cha bloku. Ikiwa haijatolewa, inarudisha MathML ya msingi.
- `setMathFont(url)` huweka karatasi ya mitindo ya herufi inayopakizwa wakati wa uchoraji usio wa moja kwa moja; mfuatano wa mtupu huzima upakizi.
- `parse(md_text = '')` hurudisha AST ya kiwango cha bloku, `meta` na `has_math`. `mdBrief(md_text = '')` hurudisha `[title, body, meta]`. `render(md_text = '', opt?)` na `toHtml(md_text = '', opt?)` hurudisha `{ html, title, desc, toc_li, meta, has_math }`.

## Sifa

- Hali ya sifuri ya regex inayotumia wahusika tu, inayofaa kwa kivinjari, Node na Bun
- Inaruhusu Frontmatter (inatambua pekee `tag`, `date`, `author`, `publish`; zote ni za hiari; `tag` inaruhusu `#a #b` au andiko la orodha; kurasa zenye `publish: false` huzungushwa kama taswira katika modo ya maendeleo na kupitishwa wakati wa usindikaji wa utoaji; kichwa kinachotumika ni H1 ya kwanza tu), meza za GFM, sanduku za kupima za majukumu, bloki za onyesho la GitHub, TOC ya maumbile ya kichwa
- Kichujio cha XSS cha hali kilicho kote (huzuia `javascript:`, `vbscript:`, `data:` isiyokuwa picha, na lebo/matukio hatari)
- Hutofautisha kiotomatiki bei `$100` na milinganyo ya ndani ya mstari `$E=mc^2$` / `$$...$$`, huku ikiweka `../math/_.js` kwa njia ya kiotomatiki inapohitajika
