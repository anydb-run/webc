# Навігація за змістом статті

Компонент плаваючого правого змісту на основі поєднання `Menu` та `scrollSpy`, що підтримує автоматичне сканування заголовків із `id` у контейнері статті, синхронізацію виділення під час прокручування та пряму гідратацію статичного змісту при SSG.

## Приклад використання

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Автоматичне сканування та рендеринг у CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Зміст', spyScan(article_el))

// Гідратація статичного змісту при SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметри та експорти

- За замовчуванням експортується `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` завжди є масивом `[[id, label, level, el?], ...]`, що відповідає вихідним даним `spyScan`, і повертає `[setSource, setTitle, unmount]`; якщо потрібно сканувати контейнер, спочатку викличте `spyScan(container)`
- Іменовано експортується `tocHydrate(root, scroll_view = window, offset = 110)`: бере під контроль вузли `.Menu.Toc` статичного рендерингу та прив'язує до них виділення під час прокручування; повертає функцію розмонтування
