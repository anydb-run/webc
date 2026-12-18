# Klikšķu ārpus elementa klausīšanās

Klausās lapas klikšķa notikumos; kad klikšķa mērķis neatrodas norādīta saknes mezgla iekšpusē, tiek izsaukta atgriezeniskā saite. Piemērots uznirstošiem logiem un izvēles sarakstu aizvēršanai.

## Lietošanas piemērs

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Parametri un atgriežamās vērtības

- `root`: robežkonteinera mezgls, klikšķi tā iekšpusē neizraisa atgriezenisko saiti
- `fn(event)`: atgriezeniskās saites funkcija, kas tiek izsaukta, klikšķinot ārpusēju apgabalu
- Atgriež tīrīšanas funkciju, ko izmanto, lai noņemtu globālo klikšķu klausīšanos
