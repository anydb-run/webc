# Poslech kliknutí mimo prvek

Poslouchá události kliknutí na stránce a spouští zpětné volání, když je kliknutí mimo určený kořenový uzel. Vhodné pro zavírání postranních panelů a rozevíracích nabídek.

## Příklad použití

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametry a návratové hodnoty

- `root`: Uzel vymezující hranice; kliknutí uvnitř tohoto uzlu zpětné volání nespustí
- `fn(event)`: Zpětné volání spuštěné při kliknutí mimo oblast
- Vrací funkci pro vyčištění, která odstraní globální posluchač kliknutí
