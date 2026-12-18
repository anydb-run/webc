# Indlæsningsanimation i ren CSS

En letvægtskomponent med ringformet indlæsningsanimation, der udelukkende er stylet og implementeret med designtokens fra `Lg`, som standard i afdæmpede, neutrale gråtoner (kan tilsidesættes med `--c-load`), tilpasser sig automatisk indstillinger for reduceret bevægelse og har ingen JS-runtime-eksporter.

## Brugseksempel

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Beskrivelse af stilklasser

- `.Load`: Ringformet indlæsningsindikator på `24x24px` som standard
- `.Load.Sm`: Kompakt indikator på `16x16px` til inline-brug eller knapper
- `.Load.Big`: Iøjnefaldende indlæsningsindikator på `36x36px`
- `.LoadBox`: Centreret pladsholdercontainer (standardminimumshøjde `120px`), der ofte bruges som pladsholder, før asynkront indhold monteres
