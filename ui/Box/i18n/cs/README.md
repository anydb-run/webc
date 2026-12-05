# Modální vyskakovací okno (podporuje překryv, tlačítko pro zavření a zavření klávesou Esc)

Modální floating panel s efektem matného skla pro centrování, podporuje vlastní obsah karty i zpětné volání při zavření.

## Příklad použití

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Upozornění')
  $add(card, title)
  return () => {}
})
```

## Popis parametrů

- render(card, boxClose): připojí obsah vyskakovacího okna a vrátí uzavírku pro vyčištění
- `dom`：Cíl připojení, výchozím způsobem se používá `$root()`
- `cls`: dodatečná třída přidaná k kořenovému uzlu `.Box` (např. `Wide` pro široké vyskakovací okno)
- Návratová funkce pro oznámení po zavření vyskakovacího okna
- `closable`：Určuje, zda lze modalitní vrstvu zavřít tlačítkem v pravém horním rohu nebo klávesou `Esc`. Výchozí hodnota: `true`
