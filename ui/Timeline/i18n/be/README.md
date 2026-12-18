# Наўігацыя па часавой шкале з карткамі дат, згрупаванымі па гадах

Спіс дата-картак з групоўкай па гадах для спісаў артыкулаў блога і журналаў версій. На настольных прыладах — прыліпная бакавая панель, на вузкіх экранах (`<= 860px`) — звычайны спіс на ўсю шырыню старонкі. Падтрымлівае CSR-рэндэрынг і статычную гідрацыю SSG.

## Прыклад выкарыстання

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Выхад рухавіка', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Прагрэсіўная гідрацыя статычнага DOM (прамаўнтаванне выпадальнага фільтра тэгаў)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Параметры і экспарты

- Значэнне па змаўчанні экспартуе `Timeline(dom, title, group_li, onPick, extraRender)`: вяртае `{ setGroups, setActive, setTitle, unmount }`
- Імянны экспарт `timelineHydrate(root)`: гідруе выпадальны фільтр `.TagFilter`, рэндэрнуты SSR, у `ui/TagFilter`; зыходзячы з `data-tag` карточак, хавае карточки, што не супадаюць, і пустыя гады; вяртае функцыю размантававання
