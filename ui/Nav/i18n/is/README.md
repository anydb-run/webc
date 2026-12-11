# Gagnsæ, fljótandi, efstfest leiðslustika

Gagnsæ, rammalaus tvíhliða slótastika sem deilir `Lg`-uppsetningartáknunum `--w-max` og `--pad-x` og stillir sér í línu við efnið fyrir neðan; hún styður að dragast sjálfkrafa saman þegar skrunílát skrunar niður og birtast aftur þegar skrunað er upp, og útflutningsr `[onNav, navEmit]` sem byggist á `rx.hook(true)` til að tengja ytra ástand eins og `--nav-top` við alla síðuna.

## Notkunardæmi

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Stikar og útflutningur

- Sjálfgefinn útflutningur `Nav(dom, scroll_view, onState)`: festir vinstri og hægri slóturnar og hlustar á skrun til að sýna/fela; skilar `[left, right, unmount]`
- Nafngreindir útflutningar `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: binda við fyrirliggjandi stikahnút og deila tilkynningum um sýnileikaástand
