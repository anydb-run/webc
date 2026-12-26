# Darllen a Sgrifennu Stôr Allweddi-Gwerth Parhaus Lleol

Amgryptio diogel ar gyfer darllen a sgrifennu llinynnau yn `localStorage` y porwr, yn gydnaws â SSR neu amgylchedd heb awdurdod storio.

## Pwyntiau allweddol cysylltu

Cyflwynwch allwedd storio nad yw'n wag a llinell werth. Mae `storeRead(key)` yn dychwelyd llinell wag pan nad oes cofnod neu pan fydd y storfa ddiarhosibl. Pan fo angen cadw data strwythuredig, dylai'r galwch ddewis y dull codio. Defnyddiwch allweddi annibynnol ar gyfer gwahanol gydrannau i osgoi gorysgrifennu dewisiadau ei gilydd.

## Enghreifftiau o ddefnydd

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Rhyngwynebau allforio

- `storeRead(key)`：Darllen pâr allweddi-gwerth llinynnol; os oes dim amgylchedd storio neu os yw'r gwerth yn wag, dychwelyd llinyn wag
- `storeWrite(key, val)`：Sgrifennu pâr allweddi-gwerth llinynnol; os yw `key` yn wag neu os nad yw'r amgylchedd yn ei gefnogi, neilltuo'n dawel
