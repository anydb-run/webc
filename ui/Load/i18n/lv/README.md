# Ielādes animācija tikai ar CSS

Uz `Lg` dizaina marķieriem balstīta viegla gredzenveida ielādes animācijas komponente, kas realizēta tikai ar stiliem; pēc noklusējuma tā izmanto atturīgu, neitrālu pelēko toņu paleti (to var pārrakstīt ar `--c-load`), automātiski pielāgojas samazināto animāciju iestatījumiem un nepiedāvā nekādus JS izpildlaika eksportus.

## Lietošanas piemērs

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Stilu klašu apraksts

- `.Load`: noklusējuma `24x24px` gredzenveida ielādes indikators
- `.Load.Sm`: kompakts `16x16px` indikators lietošanai rindā vai pogā
- `.Load.Big`: labi pamanāms `36x36px` ielādes indikators
- `.LoadBox`: centrēts viettura konteiners (noklusējuma minimālais augstums `120px`), ko bieži izmanto kā vietturi pirms asinhronā satura ievietošanas
