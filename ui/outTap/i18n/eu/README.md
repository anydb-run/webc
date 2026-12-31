# Klikak elementuaren kanpoaldean entzutea

Orriko klik-ekitaldiak entzuten dira; klikaren helburua adierazitako erro-nodoaren barruan ez dagoenean, itzulera-funtzioa aktibatzen da. Geruzak, beherako menuak eta antzekoak ixteko egokia da.

## Konexio-puntu nagusiak

Pasatu babestu beharreko nodo erroa eta `fn(event)`. Nodo erroaren eta haren nodo azpiko elementuen klikak baztertu egiten dira. Panela ixtean, deitu itzultzen den deskonekzio-funtzioari; berriz irekitzean, berriro lotu, ezkutatu den panelak kliketarako erantzuten jarraitu ez dezan.

## Erabilera-adibidea

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametroak eta itzulera-balioak

- `root`: mugako edukiontziko nodoa; barruko klikak ez du itzulera-funtzioa aktibatuko
- `fn(event)`: kanpoko eremuan klik eginenean aktibatzen den itzulera-funtzioa
- Garbitze-funtzio bat itzultzen du, globalaren klik-entzulea kentzeko erabiltzeko
