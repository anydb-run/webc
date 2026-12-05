# Кампанент пераключэння ўкладак (падтрымка неабавязковых панэляў і лакальнага захавання)

Кросплатформенны кампанент панэлі ўкладак, які падтрымлівае чыста навігацыйнае пераключэнне ўкладак і прагляд укладак з панэлямі змесціва.

## Прыклад выкарыстання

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

## Параметры і вяртаемыя значэнні

- `dom`: вузел-хост для мантавання
- `item_li`: масіў канфігурацыі ўкладак `[[val, label, renderPanel?], ...]`, дзе `label` падтрымлівае радок або функцыю
- `active_val`: значэнне элемента, выбранага па змаўчанні
- `onChange(val)`: зваротны выклік пры змене выбранага элемента
- `store_key`: неабавязковае імя ключа захавання `localStorage`
- Вяртае `[setVal, unmount]`: функцыю актыўнага пераключэння і функцыю ачысткі
