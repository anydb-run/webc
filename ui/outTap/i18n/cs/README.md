# Poslech kliknutí mimo prvek

Poslouchá události kliknutí na stránce a spouští zpětné volání, když je kliknutí mimo určený kořenový uzel. Vhodné pro zavírání postranních panelů a rozevíracích nabídek.

## Klíčové body integrace

Předávejte kořenový uzel, který má být chráněn, a `fn(event)`. Kliknutí v kořenovém uzlu a jeho poduzlech budou ignorována. Při zavření panelu zavolete vrácenou funkci pro odpojení a při opětovném otevření ji znovu přivažte, aby skrytý panel nereagoval na další kliknutí.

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
