# Skaidri plaukiojanti prie viršaus prilimpanti naršymo juosta

Skaidri, be rėmelių, abiejų pusių lizdų navigacijos juosta, bendrinanti `Lg` išdėstymo žetonus `--w-max` ir `--pad-x`, kad būtų išlyginta kairėn ir dešinėn su apačioje esančiu turiniu; palaiko automatinį suskleidimą slenkant konteineriui žemyn ir pasirodymą slenkant aukštyn, ir eksportuoja `[onNav, navEmit]`, sukurtus remiantis `rx.hook(true)`, visa puslapio sinchronizacijai su išorine būsena, pvz., `--nav-top`.

## Pagrindiniai integravimo punktai

`dom` naudojamas navigacijai, o `scroll_view` yra konteineris, kuriame vyksta faktinis slinkimas. Kairiojo ir dešiniojo turinio elementai atitinkamai priskiriami dviem grąžinamiems mazgams. Pasirenkama `onState(hidden, floated)` priima matomumo ir plaukiojimo būsenas. Atleidžiant puslapį atskirai valomos dukterinės komponentės, išorinės prenumeratos ir navigacija.

## Naudojimo pavyzdys

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametrai ir eksportas

- Numatytasis eksportas `Nav(dom, scroll_view, onState)`: prijungia kairįjį ir dešinįjį lizdus bei slenkamo matomumo ir paslėpimo stebėjimą, grąžina `[left, right, unmount]`
- Vardiniai eksportai `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: prijungia jau esamus navigacijos mazgus ir bendrina pranešimus apie matomumo ir paslėpimo būseną
