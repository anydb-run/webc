# Навігація за часовою шкалою датованих карток, згрупованих за роками

Навігація за часовою шкалою за роками з фіксацією вгорі для списків статей блогу та журналів версій. На десктопі відображається у вигляді карток із ефектом рідкого скла без зовнішньої тіні та рамкою виділення `3px double`; на мобільних пристроях (`<= 860px`) автоматично згортається в горизонтальну фіксовану смугу прокручування з повним бічним архівним ящиком `Side`. Підтримує CSR-рендеринг та статичну гідратацію SSG.

## Приклад використання

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Реліз рушія', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Поступова гідратація статичного DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Параметри та експорти

- Експорт за замовчуванням `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: повертає `{ setGroups, setActive, setTitle, unmount }`
- Іменований експорт `timelineHydrate(root, pop_dom, onPick)`: центрує виділену картку на мобільному та прикріплює архівний ящик до кнопки-тригера; повертає функцію розв'язування
