# Транспарентна лебдечка навигациска лента што се залепува за врвот

Транспарентна безрамочна двострана лентичка за навигација со слотови, која ги дели `Lg` распоредните текови `--w-max` и `--pad-x` за лево-десно порамнување со содржината подолу, поддржува автоматско собирање при скролање надолу и покажување при скролање нагоре, и извезува `[onNav, navEmit]` засновани на `rx.hook(true)` за поврзување на целата страница со надворешни состојби како `--nav-top`.

## Пример за употреба

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметри и извоз

- Подразбиен извоз `Nav(dom, scroll_view, onState)`: монтира леви и десни слотови и слушање за прикажување/скривање при скролање, враќа `[left, right, unmount]`
- Именуван извоз `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: врзува постојни навигациони јазли и споделува известувања за состојбата на прикажување/скривање
