# تېگ بەتلىرىنى ئالماشتۇرۇش كومپونېنتى (تاللاشلىق پانېل ۋە يەرلىك ساقلاشنى قوللايدۇ)

كۆپ سۇپىلىق تېگ بەلبېغى كومپونېنتى، پەقەت نۇقتىلىما تېگ ئالماشتۇرۇش ۋە مەزمۇنلۇق پانېللىق تېگ كۆرۈنۈشىنى قوللايدۇ.

## ئىشلىتىش مىسالى

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## پارامېتىر ۋە قايتۇرما قىممەت

- `dom`: ئورۇنلاشتۇرۇلىدىغان ئانا تۈگۈن
- `item_li`：بەلگە تەڭشەش تىزىملىقى `[[val, label, renderPanel?], ...]`، بۇنىڭدا `label` ئىستىلىك يۈزى ياكى فۇنكسىيە بولالايدۇ
- `active_val`：بىر-كېلىمچى تاللانغان تۈرنىڭ قىممىتى
- `onChange(val)`：تاللانغان تۈر ئۆزگەرگەندە قايتا چاقىرىلىدىغان فۇنكسىيە
- `store_key`：تاللاشقىلىق `localStorage` دا مۇداپىئە ساقلاش ئاچقۇچىنىڭ ئىسمى
- `[setVal, unmount]` قايتۇرىدۇ：ئەركىن ئالماشتۇرۇش فۇنكسىيەسى ۋە تازىلاش فۇنكسىيەسى
