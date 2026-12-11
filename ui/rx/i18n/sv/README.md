# Minimalistisk responsiv värdecontainer med härledda prenumerationer

En responsiv signalcontainer med rena funktioner och noll beroenden, som erbjuder tillståndscontainrar, härledda beräkningar och prenumerationer för sidoeffekter.

## Användningsexempel

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Exporterade gränssnitt

- `hook(replay = false)`：Skapar en modulär prenumerationsbuss baserad på `Set` med `[on, emit]`；när `replay` är aktiverat får efterföljande prenumeranter omedelbart de senaste parametrarna från den senaste utlösningen
- `val(init)`: Skapar ett responsivt värde och returnerar `[get, set, sub]`, och om värdet inte ändras hoppas notiser automatiskt över via `Object.is`
- `calc(dep_li, fn)`: Härleder ett beräknat värde baserat på listan med beroendesignaler och returnerar `[get, unmount, sub]`
- `bind(src, fn)`: Exekverar kallbacken omedelbart en gång och prenumererar på ändringar, och returnerar en funktion för att avbryta prenumerationen
