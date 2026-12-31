# Priehľadný plávajúci stropný navigačný panel

Priehľadný navigačný panel bez rámika s bočnými slotmi na oboch stranách, ktorý zdieľa layoutové tokeny `Lg` `--w-max` a `--pad-x`, vďaka čomu je doľava a doprava zarovnaný s obsahom pod ním, podporuje automatické skrytie pri posúvaní kontajnera nadol a vysunutie pri posúvaní nahor a exportuje `[onNav, navEmit]` založené na `rx.hook(true)` na prepojenie celej stránky s externými stavmi, ako je `--nav-top`.

## Dôležité body integrácie

`dom` sa používa na umiestnenie navigácie, `scroll_view` je kontajner, v ktorom sa skutočne uskutočňuje posúvanie. Obsah na ľavej a pravej strane priraďte k dvom vráteným uzlom. Voliteľná funkcia `onState(hidden, floated)` prijíma stavy viditeľnosti a plavania. Po odpojení stránky postupne vyčistite podkomponenty, externé odbery a navigáciu.

## Príklad použitia

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametre a exporty

- Predvolený export `Nav(dom, scroll_view, onState)`: pripojí ľavý a pravý slot a listener zobrazovania a skrývania pri posúvaní, vráti `[left, right, unmount]`
- Pomenované exporty `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: naviažu existujúci navigačný uzol a zdieľajú notifikácie o stave zobrazenia a skrytia
