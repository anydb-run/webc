# Stilar för räknebrickor och statuspiller

Rensklad stiliserad glasbricka i form av miniatyrpiller (`.Badge`), delar glasfinish (`--bg-ctl`), hårsmal kant och mjuk skugga med `.BtnC`/`.BtnP`, standardmonospacerad siffrayout, inbyggda semantiska varianter för normal, primär, framgång och varning.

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
