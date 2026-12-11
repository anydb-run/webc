# Еллар буенча төркемләнгән дата карталары вакыт сызыгы навигациясе

Блог мәкаләләре исемлегенә һәм версия логларына исәпләнгән экран өстенә ябышучы еллар вакыт сызыгы навигациясе. Өстәл версиясендә тышкы күләгәсез «сыек пыяла» карталары һәм `3px double` сайланма кыры белән күрсәтелә; мобиль версиядә (`<= 860px`) автоматик рәвештә горизонталь ябышучы сөргечкә җыела һәм `Side` тулы архив панеле белән бергә эшли. CSR рендерингына һәм SSG статик гидратациясенә ярдәм итә.

## Куллану мисалы

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Двигатель чыгарылышы', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Прогрессив гидратацияле статик DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметрлар һәм экспорт

- Дәү экспорт `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` кайтара
- Исемле экспорт `timelineHydrate(root, pop_dom, onPick)`: мобиль версиядә уртада урнашкан аерып күрсәтелгән картаны һәм архив панеле ачучы төймәгә бәйли, шулай ук юк итү функциясен кайтара
