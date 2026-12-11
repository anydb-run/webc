# Наўігацыя па часавой шкале з карткамі дат, згрупаванымі па гадах

Прыліпальная наўігацыя па часавой шкале з групіроўкай па гадах для спісаў артыкулаў блога і журналаў версій. На настольных прыладах адлюстроўваецца ў выглядзе картак з эфектам вадкага шкла без знешняй цені і вылучальнай рамкай `3px double`; на мабільных прыладах (з шырынёй `<= 860px`) аўтаматычна згортваецца ў гарызантальную прыліпальную шкалу з поўным баковым меню архіваў `Side`. Падтрымлівае рэндэрынг CSR і статычную гідрацыю SSG.

## Прыклад выкарыстання

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Выхад рухавіка', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Прагрэсіўная гідрацыя статычнага DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметры і экспарты

- Экспарт па змаўчанні `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: вяртае `{ setGroups, setActive, setTitle, unmount }`
- Іменаваны экспарт `timelineHydrate(root, pop_dom, onPick)`: цэнтруе вылучаную картку на мабільных прыладах і далучае баковае меню архіваў да кнопкі запуску; вяртае функцыю размантавання
