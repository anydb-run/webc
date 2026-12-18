# Průhledná plovoucí navigační lišta ukotvená k hornímu okraji

Průhledný navigační pruh bez rámečku se sloty na obou stranách. Sdílí layoutové tokeny `Lg` – `--w-max` a `--pad-x`, které ho zleva i zprava zarovnají s obsahem pod ním. Podporuje automatické skrytí při posouvání kontejneru dolů a zobrazení při posouvání nahoru. Exportuje `[onNav, navEmit]` založené na `rx.hook(true)` pro stránkovou koordinaci s externími stavy, jako je `--nav-top`.

## Příklad použití

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametry a exporty

- Výchozí export `Nav(dom, scroll_view, onState)`: připojí levý i pravý slot a naslouchá posouvání pro skrytí či zobrazení; vrátí `[left, right, unmount]`.
- Názevové exporty `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: propojí existující navigační uzly a sdílejí oznámení o skrytí či zobrazení.
