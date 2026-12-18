# Dölj vid nedåtrullning, visa vid uppåtrullning

Lyssna på rullningsriktningen i behållaren och utlösa, med de-bounce-tröskel, att navigeringsfältet eller det flytande verktygsfältet döljs eller visas.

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
