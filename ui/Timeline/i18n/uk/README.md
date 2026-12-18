# Навігація за часовою шкалою датованих карток, згрупованих за роками

Список карток дат, згрупованих за роками, для переліку статей блогу та журналів змін; на настільних пристроях — фіксована бічна панель, на вузьких екранах (`<= 860px`) — звичайний список на всю ширину сторінки. Підтримує CSR-рендеринг та статичну гідратацію SSG.

## Приклад використання

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Реліз рушія', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Поступова гідратація статичного DOM (кріплення випадаючого фільтра з тегами)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Параметри та експорти

- За замовчуванням експортується `Timeline(dom, title, group_li, onPick, extraRender)`: повертає `{ setGroups, setActive, setTitle, unmount }`
- Іменовано експортується `timelineHydrate(root)`: гідратує випадаючий елемент `.TagFilter`, відрендерований SSR, у `ui/TagFilter`, приховує картки, що не відповідають `data-tag`, і порожні роки, повертає функцію вивільнення ресурсів
