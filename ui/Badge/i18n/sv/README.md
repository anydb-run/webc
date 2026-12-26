# Stilar för räknebrickor och statuspiller

Ren stilbaserad halvgenomskinlig glasminipärl-insign (`.Badge`), kombinerar ljusfärgad bakgrund, tunn kontur och övre mikro-höjdljus, som standard med `11px` jämnta siffror, inbyggd med fem semantiska varianter: vanlig, primär, lyckad, varning och fel.

## Viktiga punkter för anslutning

Efter att ha importerat stilen, lägg bara till `Badge` på räknenoden. När du uppdaterar antalet, ändra texten direkt. När du växlar tillstånd, byt klass till `Ok`, `Err` m.fl. – ingen initialisering eller prenumeration krävs. Om du använder färger för att visa tillståndet, behåll även en textbeskrivning.

## Användningsexempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beskrivning av stilklasser

- `.Badge`: Basglaspärl för räkning (`20px` hög, `11px` tecknstorlek), aktiverar `tabular-nums` jämnta siffror
- `.Badge.Main`: Primärfärgad ljus bakgrund och konturinsign
- `.Badge.Ok`: Grön ljus bakgrund och konturinsign
- `.Badge.Warn`: Amber ljus bakgrund och konturinsign
- `.Badge.Err`: Röd ljus bakgrund och konturinsign
