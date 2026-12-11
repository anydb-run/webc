# Stijlen voor tellerbadges en statuspillen

Puur gestileerde, minimalistische pill-badges (`.Badge`), standaard met numerieke opmaak in vaste breedte, met ingebouwde semantische varianten voor standaard, primair, succes en waarschuwing.

## Gebruiksvoorbeelden

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Uitleg van stijlklassen

- `.Badge`: basisgrijze, afgeronde tellerpil met numerieke opmaak in vaste breedte via `tabular-nums`
- `.Badge.Main`: lichte, semi-transparante statuslabel in primair blauw
- `.Badge.Ok`: lichte, semi-transparante positieve label in groen
- `.Badge.Err`: lichte, semi-transparante waarschuwingslabel in rood
