# Dritarja modale (mbështet maskën, butonin e mbylljes dhe mbylljen me Esc)

Shtresë modale me efekt xhami të mjegullt për qendërim, me mbështetje për përmbajtje të personalizuar të kartës dhe funksion kthimi për mbylljen.

## Shembull përdorimi

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Përmbajtja e njoftimit')
  $add(card, title)
  return () => {}
})
```

## Përshkrimi i parametrave

- `render(card, boxClose)`：Ngarkon përmbajtjen e dritares pop-up dhe mund të kthejë një funksion pastrimi
- `dom`：Kontejneri ku ngarkohet, me `$root()` si zgjedhje parazgjedhje
- Klasa shtesë që i shtohet nyjës rrënjë `.Box` (p.sh. `Wide` për një dritare pop-up të gjerë)
- Kthimi i njoftimit pas mbylljes së dritares pop-up
- `closable`：Nëse lejohet mbyllja nga maska, butoni në këndin e sipërm djathtas dhe `Esc`, vlera parazgjedhëse është `true`
