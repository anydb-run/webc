# Modalno pojavno okno (podpira prekrivno plast, gumb za zaprtje in zaprtje s tipko Esc)

Matirana modalna plast za osredotočeno prikazovanje, ki podpira prilagodljivo vsebino kartice in povratno funkcijo za zaprtje.

## Primer uporabe

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Vsebina opomnika')
  $add(card, title)
  return () => {}
})
```

## Opis parametrov

- render(card, boxClose): prilepi vsebino pojavnega okna in lahko vrne zapiralno zaporko
- `dom`: ciljni vsebnik za priklop, privzeto se uporablja `$root()`
- `cls`: Dodatno razredno ime, ki se doda korenskemu vozlišču `.Box` (npr. `Wide` za široko pojavno okno)
- Obvestilni povratni klic po zaprtju pojavnega okna
- `closable`: ali je dovoljeno zaprtje prek prekrivne plasti, gumba v zgornjem desnem kotu in tipke `Esc`, privzeto `true`
