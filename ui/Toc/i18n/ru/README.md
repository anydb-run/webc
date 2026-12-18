# Навигация по оглавлению статьи

Компонент плавающего справа оглавления на основе комбинации `Menu` и `scrollSpy`, поддерживающий автоматическое сканирование заголовков с `id` из контейнера статьи, синхронизацию прокрутки с подсветкой, а также прямую гидратацию статического оглавления при SSG.

## Пример использования

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Автоматическое сканирование и рендеринг при CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Содержание', spyScan(article_el))

// Гидратация статического оглавления при SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметры и экспорт

- По умолчанию экспортируется `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` всегда представляет собой массив вида `[[id, label, level, el?], ...]`, совпадающий с результатом `spyScan`, и возвращает `[setSource, setTitle, unmount]`; для сканирования из контейнера сначала вызовите `spyScan(container)`
- Именованный экспорт `tocHydrate(root, scroll_view = window, offset = 110)`: перехватывает узел `.Menu.Toc` статического рендеринга и привязывает к нему подсветку при прокрутке, возвращает функцию удаления привязки
