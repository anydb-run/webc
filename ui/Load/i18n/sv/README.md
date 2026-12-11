# Laddningsanimation i ren CSS

En lättviktig, rent stilbaserad komponent för ringformad laddningsanimation, byggd på design-tokens i `Lg`. Som standard används en återhållsam, neutral gråskala (kan åsidosättas med `--c-load`), och den anpassas automatiskt till inställningar för reducerad rörelse, utan några JS-exporter för körtid.

## Användningsexempel

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Beskrivning av stilklasser

- `.Load`: Ringformad laddningsindikator, `24x24px` som standard
- `.Load.Sm`: Kompakt indikator på `16x16px` för inline- eller knappbruk
- `.Load.Big`: Iögonfallande laddningsindikator på `36x36px`
- `.LoadBox`: Centrerad platshållarbehållare (minimihöjd `120px` som standard), används ofta som platshållare innan asynkront innehåll monteras
