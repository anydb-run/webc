# Прозрачная плавающая панель навигации с закреплением сверху

Прозрачная навигационная панель без рамки с двусторонними слотами, использующая общие токены макета `Lg` `--w-max` и `--pad-x` и выровненная по левому и правому краям с содержимым ниже; автоматически сворачивается при прокрутке контейнера вниз и появляется при прокрутке вверх, а также экспортирует `[onNav, navEmit]` на основе `rx.hook(true)` для синхронизации со внешними состояниями, такими как `--nav-top`, на уровне всей страницы.

## Пример использования

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметры и экспорты

- Экспорт по умолчанию `Nav(dom, scroll_view, onState)`: монтирует левый и правый слоты и прослушивание показа/скрытия при прокрутке, возвращает `[left, right, unmount]`
- Именованные экспорты `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: привязывают существующие узлы навигации и совместно используют уведомления о состоянии показа/скрытия
