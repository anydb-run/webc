# ڕێنیشاندەری پێڕستی سەرەداوی وتار

پێکهاتەی فڵۆتی پێڕستی سەرەداوی لەلای ڕاست کە لە تێکەڵکردنی `Menu` و `scrollSpy` دروستکراوە؛ پشتگیری لە خۆکارانە پشکنینی سەردێڕەکانی هەبوو بە `id` لەناو کۆنتەینەری وتار، ڕووناکبوونەوەی هاوکات لەگەڵ سکڕۆڵ، و هایدڕەیتکردنی ڕاستەوخۆی پێڕستی وێستەی SSG دەکات.

## نموونەی بەکارهێنان

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// ڕەندەرکردنی پشکنینی خۆکارانەی CSR
const [setSource, setTitle, unmount] = Toc(aside, 'بیرکار', spyScan(article_el))

// هایدڕەیتکردنی وێستەی SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## پارامەتەرەکان و دەرچوونەکان

- دەرهێنانی بنەڕەتی `Toc(dom, title, src, scroll_view = window, offset = 110)` ـە: `src` بە شێوەی جێگیر ئارایەی `[[id, label, level, el?], ...]` ـە، لەگەڵ دەرئەنجامی `spyScan` یەکسانە، ئەوەی دەگەڕێنەوە `[setSource, setTitle, unmount]` ـە؛ ئەگەر پێویست بێت لە کۆنتەینەرێکدا پشکنین بکرێت، پێشتر `spyScan(container)` بانگ بکە
- دەرچوونی ناودارکراو `tocHydrate(root, scroll_view = window, offset = 110)`ە: گرێبەستی گرتنەدەست دەکات بۆ گرێی `.Menu.Toc`ی ڕەندەرکراوی وێست و ڕووناککردنەوەی هاوکاتی سکڕۆڵ پەیوەند دەکات، فانکشنی دەرکردن دەگەڕێنێتەوە
