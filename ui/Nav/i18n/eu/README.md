# Nabigazio-barraren adabaki gardena, flotatzailea eta goian finkatua

Alboko bi ataka dituen nabigazio-banda garden eta markorik gabea; beheko edukiarekin ezker-eskuinetan lerrokatzeko `Lg` diseinuaren `--w-max` eta `--pad-x` tokenak partekatzen ditu. Scroll-kontainerrean beherantz egiten denean automatikoki ezkutatzen da eta gorantz egiten denean flotatuta agertzen da. Gainera, `rx.hook(true)`-an oinarritutako `[onNav, navEmit]` esportatzen ditu, orrialde osoan `--nav-top` bezalako kanpoko egoerekin koordinatzeko.

## Integrazioaren gako-puntuak

`dom` nabigazioa kokatzeko erabiltzen da, eta `scroll_view` benetan irristatzea gertatzen den edukiontzia da. Ezkerreko eta eskuineko edukiak, banaka, itzulitako bi nodoei lotu. Aukerako `onState(hidden, floated)` funtzioak ikusgarritasun- eta flotazio-egoerak jasotzen ditu. Orria deskargatzean, azpikosagaiak, kanpoko harpidetzak eta nabigazioa banaka garbitu.

## Erabilera-adibidea

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Parametroak eta esportazioak

- Lehenetsitako esportazioa `Nav(dom, scroll_view, onState)` da: ezkerreko eta eskuineko atakak muntatzen ditu eta scrollaren arabera erakutsi edo ezkutatzeko entzulea gehitzen du; `[left, right, unmount]` itzultzen du
- `navBind(root, scroll_view, onState)`, `onNav(fn)` eta `navEmit(hide, floated)` esportazio izendatuak: lehendik dagoen nabigazio-nodoa lotzen dute eta erakutsi edo ezkutatzeko egoeraren jakinarazpenak partekatzen dituzte
