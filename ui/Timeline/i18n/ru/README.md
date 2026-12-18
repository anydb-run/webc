# Навигационная временная шкала с карточками дат по годам

Список карточек с датами, сгруппированных по годам, для списка статей блога и журналов изменений. На десктопе — прикреплённая боковая панель; на узких экранах (`<= 860px`) вырождается в обычный список на ширину страницы. Поддерживает рендеринг на стороне клиента (CSR) и статическую гидратацию при SSG.

## Пример использования

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Блог',
  [['2026', [['Выход движка', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Постепенная гидратация статического DOM (монтаж выпадающего фильтра по тегам)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Параметры и экспорт

- Экспорт по умолчанию `Timeline(dom, title, group_li, onPick, extraRender)`: возвращает `{ setGroups, setActive, setTitle, unmount }`
- Именованный экспорт `timelineHydrate(root)`: гидратирует выпадающий список `.TagFilter`, выведенный SSR, в `ui/TagFilter`, скрывает карточки, не совпадающие с тегом из `data-tag`, и пустые годы; возвращает функцию размонтирования
