# Modalais uznirstošais logs (atbalsta aizsegumu, aizvēršanas pogu un aizvēršanu ar taustiņu Esc)

Centrēta miglotā stikla modālā uzpeldošā kārtiņa, kas atbalsta pielāgotu kartes saturu un aizvēršanas atgriezenisko saiti.

## Lietošanas piemērs

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Norāžu saturs')
  $add(card, title)
  return () => {}
})
```

## Parametru apraksts

- render(card, boxClose): pievieno uznirstošā loga saturu un var atgriezt tīrīšanas slēdzi
- dom: pievieno mērķa konteinerim, pēc noklusējuma izmanto `$root()`
- `cls`: papildu klases nosaukums, kas tiek pievienots saknes mezglam `.Box` (piemēram, `Wide` — plata uznirstošā loga klase)
- atgriezeniskā saite, kas tiek izsaukta pēc uznirstošā loga aizvēršanas
- Vai ir atļauts aizsegu slēgt ar aizsegu, augšējā labajā stūrī esošo pogu un taustiņu `Esc`; noklusējuma vērtība ir `true`
