# Dölj vid nedåtrullning, visa vid uppåtrullning

Lyssna på rullningsriktningen i behållaren och utlösa, med de-bounce-tröskel, att navigeringsfältet eller det flytande verktygsfältet döljs eller visas.

## Viktiga punkter vid anslutning

Obligatoriska parametrar är rullningscontainern och `onChange(hidden, floated)`. `offset` bestämmer var fästläget börjar, och `delta` bestämmer hur mycket som måste rullas innan synligheten ändras. Callbacken utlöses endast när tillståndet ändras, och den returnerade avkopplingsfunktionen anropas när sidan lämnas.

## Användningsexempel

```js
import scrollHide from './ui/scrollHide/_.js'

const un = scrollHide(scroll_view, (hide) => {
  nav.classList.toggle('Hide', hide)
})
```

## Parametrar och returvärden

- `scroll_view`: elementet som lyssnar på rullning
- `onChange(hide)`: callback vid tillståndsändring, `true` skickas vid nedåtrullning (dölj), `false` vid uppåtrullning (visa)
- `offset = 48`: övre säkerhetströskel, fältet visas alltid om rullningsavståndet inte överstiger detta värde
- `delta = 6`: de-bounce-stegtröskel, filtrerar små skakningar för att undvika frekvent flimmer
- Returnerar rensningsfunktionen `unmount()` för att avbryta rullningslyssningen
