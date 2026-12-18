# پانێڵی گۆڕینی فەرمانە چەندسەرچاوەییەکان

پانێڵێکی پیشاندانی فەرمانە تێکەڵەکانی `Tab`، `Select`، `Code` و `store`؛ پشتگیری لە جێگیرکردنی هەڵبژاردەی داکەوتوو لە ناونیشانی تەبەکان، هاوکات‌کردنی دەرئەنجامی فەرمان و هەڵگرتنی هەڵبژاردە ناوخۆییەکان.

## نموونەی بەکارهێنان

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ئۆنلاین'
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ناوخۆیی'
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## پارامەتەرەکان و بەهاگەڕاوەکان

- `dom`：گرێدانی گرێی میواندار
- `tab_li`：لیستی تاپلەکانی تاپ `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`، کە تێیدا `opt_li` لیستی تاپلەکانی `[[value, label, meta?], ...]`ە
- `active_val`：بەهای تەبی چالاککراوی بنەڕەتی
- `store_key`：ناوی کلیلە هەڵبژاردەیی بۆ هەڵگرتنی هەڵبژاردەی تەب
- بەهاگەڕاوەکە `[setLabels, refresh, unmount]`ـە: نوێکردنەوەی دینامیکیی ناونیشانی تەبەکان، نوێکردنەوەی زۆرەملێی ناوەڕۆکی فەرمان و فەنکشنی پاککردنەوەی هەڵوەشاندنەوە
