# markdown ශුන්‍ය රෙගුලර්-එක්ස්ප්‍රෙෂන් තත්ත්ව යන්ත්‍ර Markdown විශ්ලේෂකය

ශුද්ධ JS තත්ත්ව යන්ත්‍රයක් මඟින් ක්‍රියාත්මක කරන CommonMark / GFM / Frontmatter / Math Markdown විශ්ලේෂණය සහ HTML සංකේතකරණ යන්ත්‍රයකි. මූලික විශ්ලේෂණ කේතයේ රෙගුලර්-එක්ස්ප්‍රෙෂන් ශුන්‍ය වන අතර, අන්තර්ගත ඒකාකාර HTML ආරක්ෂිත පෙරීමක් ඇති අතර අවශ්‍යතාව අනුව `ui/math` ඩයනමික්ව ආයාත් කර සූත්‍ර ප්‍රදර්ශනය කෙරේ.

## භාවිතය

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` සහ `toHtml(md_text, opt)` ප්‍රදර්ශන විකල්ප එකම භාවිත කරයි. `mdOptions()` කතු කිරීමෙන් සෑම විටම ස්වාධීන උදාහරණයක් නිර්මාණය වේ.

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank` යනු පිළිවෙළින් අඟන් බිඳීම්, මුල්ම මට්ටමේ ශිර්ෂක ඉවත් කිරීම, ශිර්ෂක ID උත්පාදනය සහ බාහිර ලිංක් නව දළකවල විවෘත කිරීම පාලනය කරයි.
- `setPrefix(href_prefix, src_prefix = '')` එකවර ලිංක් සහ සම්පත් පූප්‍රාභයන් නියම කරයි. සම්පත් පූප්‍රාභය හිස් නම් ලිංක් පූප්‍රාභය නැවත භාවිතා වේ.
- `setHrefResolve(resolve)` ස්වයං නිර්මිත ලිංක් විසඳුම් ශ්‍රිත්තයක් නියම කරයි. අපේක්ෂා `resolve(raw, is_img)` වන අතර `is_img` රූප ලිංක් වෙනස් කරයි. ශුන්‍ය නොවන අකුරු මාලාවක් ආපසු ලැබුනොත් එය ප්‍රමුඛතාව ලබා, ශුන්‍ය අගයක් ආපසු ලැබුනොත් පූප්‍රාභය සම්බන්ධනයට පුරනය වේ.
- `setMathRender(render)` සූත්‍ර ප්‍රදර්ශන ශ්‍රිත්තයක් සහිත කරයි. අපේක්ෂා `render(tex, display)` වන අතර `display` සත්‍ය වන විට මට්ටම්-ප්‍රමාණයේ සූත්‍රය ප්‍රදර්ශනය වේ. අනුප්‍රාප්ත නම් default MathML ආපසු ලබා දේ.
- `setMathFont(url)` අසංඛ්‍යාත්මක ප්‍රදර්ශනයේදී පූරණය වන අකුරු ශෛලී පත්‍රය නියම කරයි. හිස් අකුරු මාලාවක් පූරණය නතර කරයි.
- `parse(md_text = '')` මට්ටම්-ප්‍රමාණයේ AST, `meta` සහ `has_math` ආපසු ලබා දේ. `mdBrief(md_text = '')` `[title, body, meta]` ආපසු ලබා දේ. `render(md_text = '', opt?)` සහ `toHtml(md_text = '', opt?)` `{ html, title, desc, toc_li, meta, has_math }` ආපසු ලබා දේ.

## විශේෂාංග

- රෙගුලර්-එක්ස්ප්‍රෙෂන් ශුන්‍ය, ශුද්ධ අක්ෂර තත්ත්ව යන්ත්‍රයක්. බ්‍රවුසර, Node සහ Bun සමඟ අනුකූල වේ.
- Frontmatter (ඒවා අතරින් `tag`, `date`, `author`, `publish` විතරයි සැකසෙන්නේ; ඕනෑමයට වහිග කරන්න පුළුවන්; `tag` `#a #b` හෝ ලැයිස්තු ආකාරයට දක්වන්න පුළුවන්; `publish: false` කියලා සලකුණු කළ පිටු development mode එකේදී draft preview විදියට දිස්වලා, production build එකේදී skip කරනවා; title එක initial H1 විතරයි ගන්නවා), GFM වගුවල, task checkbox, GitHub Alert block, heading anchor TOC සහය දෙනවා
- අන්තර්ගත ඒකාකාර තත්ත්ව යන්ත්‍ර XSS පෙරීමක් ඇත (`javascript:`, `vbscript:`, රූප නොවන `data:` සහ අවදානම් ටැග්/සිදුවීම් අවහිර කරයි)
- මිල `$100` සහ පේළි අභ්‍යන්තර සූත්‍ර `$E=mc^2$` / `$$...$$` ස්වයංක්‍රීයව වෙන් කර හඳුනාගෙන, අවශ්‍යතාව අනුව `../math/_.js` ඩයනමික්ව ආයාත් කරයි
