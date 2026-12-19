# Stilar för räknebrickor och statuspiller

Rensklad stiliserad glasbricka i form av miniatyrpiller (`.Badge`), delar glasfinish (`--bg-ctl`), hårsmal kant och mjuk skugga med `.BtnC`/`.BtnP`, standardmonospacerad siffrayout, inbyggda semantiska varianter för normal, primär, framgång och varning.

## Viktiga punkter för anslutning

Efter att ha importerat stilen, lägg bara till `Badge` på räknenoden. När du uppdaterar antalet, ändra texten direkt. När du växlar tillstånd, byt klass till `Ok`, `Err` m.fl. – ingen initialisering eller prenumeration krävs. Om du använder färger för att visa tillståndet, behåll även en textbeskrivning.

## Användningsexempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Beskrivning av stilklasser

- `.Badge`: Grundläggande glasräkningspiller (`20px` hög), aktiverar `tabular-nums` monospacerade siffror
- `.Badge.Main`: Primärfärgad konturtextetikett
- `.Badge.Ok`: Grön konturtextetikett
- `.Badge.Err`: Röd konturtextetikett
