# ڕێنیشاندەری هێڵی کاتی کارتی بەروار بە پۆلێنی ساڵ

ڕێنیشاندەری هێڵی کاتی ساڵی چەسپاوە بۆ لیستی وتارەکانی بلۆگ و تۆماری وەشانەکان؛ لە سەرنوشتدا بە کارتی شووشەی شلەوەی بێ سێبەری دەرەوە و چوارچێوەی هەڵبژاردنی `3px double` پیشان دەدرێت، لە مۆبایلدا (`<= 860px`) بە شێوەی خۆکار کۆ دەکرێتەوە بۆ ڕێڕەوی ئاسۆیی چەسپاو و بە کشانی پڕتێڕوانینی `Side` بۆ ئەرشیفکردنی تەواو هاوکاری دەکات؛ ڕەندەرکردنی CSR و هیدراتیۆنی ستاتیکی SSG پشتگیری دەکات.

## نموونەی بەکارهێنان

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'بلۆگ',
  [['2026', [['بڵاوکردنەوەی ئەنژین', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// هیدراتیۆنی پلەبەپلەی DOMی ستاتیکی
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## پارامەتەرەکان و هەناردەکردن

- هەناردەکردنی بنەڕەتی `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` دەگەڕێنێتەوە
- هەناردەکردنی ناودار `timelineHydrate(root, pop_dom, onPick)`: کارتی هەڵبژێردراوی مۆبایل لە ناوەند دادەنێت و کشانی ئەرشیفکردن بۆ دوگمەی هاندەر پەیوەست دەکات؛ فانکشنی هەڵوەشاندنەوە دەگەڕێنێتەوە
