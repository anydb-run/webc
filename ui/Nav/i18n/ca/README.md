# Barra de navegació superior flotant i transparent

Barra de navegació de ranures laterals transparent i sense vora, que comparteix els tokens de disseny `Lg` `--w-max` i `--pad-x` per alinear-se a esquerra i dreta amb el contingut inferior; admet ocultar-se automàticament en desplaçar-se cap avall amb el contenidor de desplaçament i reaparèixer en desplaçar-se cap amunt, i exporta `[onNav, navEmit]` basats en `rx.hook(true)` perquè tota la pàgina es pugui sincronitzar amb estats externs com `--nav-top`.

## Exemple d'ús

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Paràmetres i exportacions

- Exportació per defecte `Nav(dom, scroll_view, onState)`: munta les ranures esquerra i dreta i l'escolta d'aparició/ocultació segons el desplaçament, i retorna `[left, right, unmount]`
- Exportacions anomenades `navBind(root, scroll_view, onState)`, `onNav(fn)` i `navEmit(hide, floated)`: vinculen nodes de navegació existents i comparteixen notificacions de l'estat d'aparició/ocultació
