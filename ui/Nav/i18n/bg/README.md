# Прозрачен плуващ таванен навигационен бар

Прозрачна навигационна лента без рамки и с двойни слотове, която споделя зададените от `Lg` токени за оформление `--w-max` и `--pad-x` с долното съдържание за ляво-дясно подравняване. Поддържа автоматично прибиране при превъртане надолу на контейнера и появяване при превъртане нагоре, като експортира `[onNav, navEmit]` въз основа на `rx.hook(true)` за синхронизиране с външни състояния като `--nav-top` в цялата страница.

## Пример за употреба

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметри и експортирани функции

- По подразбиране се експортира `Nav(dom, scroll_view, onState)`: монтира левия и десния слот и проследява показването/скриването при превъртане, като връща `[left, right, unmount]`
- Именувано експортиране на `navBind(root, scroll_view, onState)`, `onNav(fn)` и `navEmit(hide, floated)`: свързва съществуващи възли на навигацията и споделя известия за състоянието на показване/скриване
