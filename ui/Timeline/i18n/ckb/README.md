# ڕێنیشاندەری هێڵی کاتی کارتی بەروار بە پۆلێنی ساڵ

لیستی کارتی ڕۆژژمێری بەگروپی ساڵ، بۆ لیستی وتارەکانی بلۆگ و تۆماری وەشانەکان؛ لە مێزدا وەک سایدبارێکی چەسپاوە پیشان دەدرێت، لە شاشە تەسکەکاندا (`<= 860px`) دەگەڕێتەوە بۆ لیستێکی ئاسایی بە پانیی پەڕەکە، و پشتگیری ڕەندەرکردنی CSR و هیدراتیۆنی ستاتیکی SSG دەکات.

## نموونەی بەکارهێنان

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'بلۆگ',
  [['2026', [['بڵاوکردنەوەی ئەنژین', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// هیدراتیۆنی پلەبەپلەی DOMی ستاتیکی (ڕیخستنی فیلتەری کشانەوەی تێگەکان)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## پارامەتەرەکان و هەناردەکردن

- دەرکردنی بنەڕەتی `Timeline(dom, title, group_li, onPick, extraRender)`: دەگەڕێنێتەوە `{ setGroups, setActive, setTitle, unmount }`
- دەرکردنی ناودار `timelineHydrate(root)`: کشانەوەی `.TagFilter`ی ڕاستەوخۆ دەرچووی SSR دەکاتە `ui/TagFilter`ی هیدراتکراو، بەپێی `data-tag`ی کارتەکان، کارتە ناگونجاوەکان و ساڵە بەتاڵەکان دەشارێتەوە، و فەنکشنی هەڵوەشاندنەوە دەگەڕێنێتەوە
