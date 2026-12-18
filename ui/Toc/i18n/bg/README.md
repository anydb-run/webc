# Навигация по съдържанието на статията

Компонент за плаващ списък със съдържание вдясно, базиран на комбинацията между `Menu` и `scrollSpy`. Поддържа автоматично сканиране на заглавията с `id` в контейнера на статията, синхронизирано подчертаване при превъртане и директна хидратация на статичния списък при SSG.

## Пример за използване

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Автоматично сканиране и рендериране при CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Съдържание', spyScan(article_el))

// Статична хидратация при SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметри и експортирани функции

- Експорт по подразбиране `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` е фиксирано като масив от вида `[[id, label, level, el?], ...]`, съответстващ на изхода на `spyScan`, връща `[setSource, setTitle, unmount]`; при необходимост от сканиране от контейнер, първо се извиква `spyScan(container)`
- Експортираната с име функция `tocHydrate(root, scroll_view = window, offset = 110)`: поема контрола върху рендерирания статично възел `.Menu.Toc` и свързва подчертаването при превъртане, като връща функция за отписване
