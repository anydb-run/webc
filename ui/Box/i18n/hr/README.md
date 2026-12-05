# Modalni iskačući prozor (podržava masku, gumb za zatvaranje i zatvaranje tipkom Esc)

Staklasti modalni sloj za centriranje, s podrškom za prilagodivu karticu i povratni poziv pri zatvaranju.

## Primjer uporabe

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Sadržaj obavijesti')
  $add(card, title)
  return () => {}
})
```

## Objašnjenje parametara

- `render(card, boxClose)`：montira sadržaj iskačuće prozora i može vratiti zatvarač za čišćenje
- `dom`：ciljni kontejner za montiranje, zadano se koristi `$root()`
- `cls`：Dodatno ime klase koje se pridodaje korijenskom čvoru `.Box` (npr. `Wide` za široki iskačući prozor)
- `onClose`：Povratna funkcija obavijesti nakon zatvaranja skočnog prozora
- `closable`：Određuje dopušta li se zatvaranje preklopa, gumba u gornjem desnom kutu i tipke `Esc`, zadan vrijednost `true`
