# Навигација по временска линија со картички за датуми, групирани по години

Навигација по прилепена временска линија со години, наменета за списоци на блог-статии и евиденции на верзии; на десктоп се прикажува со течностно-стаклени картички без надворешни сенки и со рамка за избор `3px double`, а на мобилни уреди (`<= 860px`) автоматски се собира во хоризонтална прилепена шина и се користи заедно со целосната фиока за архива `Side`; поддржува CSR рендерирање и статичка хидратација со SSG.

## Пример за употреба

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Објавување на моторот', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Постепена хидратација на статичкиот DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметри и извози

- Подразбиен извоз `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: враќа `{ setGroups, setActive, setTitle, unmount }`
- Именуван извоз `timelineHydrate(root, pop_dom, onPick)`: ги поставува во центар истакнатите мобилни картички и ја прикачува фиоката за архива на копчето за активирање; враќа функција за отстранување
