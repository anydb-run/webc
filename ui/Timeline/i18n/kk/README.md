# Жыл бойынша топаналған күн карталарының уақыт сызығы навигациясы

Блог мақалаларының тізімі мен нұсқа журналдарына арналған терезе шетіне жабысатын жыл уақыт сызығы навигациясы. Десктопта сыртқы көлеңкесіз сұйық шыны карталары мен `3px double` таңдау шеңбері арқылы көрсетіледі; мобильді нұсқада (`<= 860px`) автоматты түрде көлденең жабысатын жылжымалы жолаққа жиналып, `Side` толық архив тартпасымен жұмыс істейді. CSR рендерлеуі мен SSG статикалық гидратациясын қолдайды.

## Қолдану мысалы

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Қозғалтқыш жариялауы', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Біртіндеп гидратацияланатын статикалық DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметрлер мен экспорт

- Дәстүрлі экспорт `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` қайтарады
- Атаулы экспорт `timelineHydrate(root, pop_dom, onPick)`: мобильді нұсқада белгіленген картаны ортаға орналастырып, іске қосу түймесіне архив тартпасын тіркейді; ажырату функциясын қайтарады
