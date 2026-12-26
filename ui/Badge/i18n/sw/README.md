# Muundo wa alama za kuhesabu na vidonge vya hali

Beji ndogo ya umwili wa kioo cha nusu-wazi, ya mtindo pekee (`.Badge`), inayojumuisha uso wa rangi nyepesi, mstari chungu na mngao mdogo upate wa juu; kwa sio hutumia mpangilio wa namba za ukubwa-sawa za `11px`, na ina tofauti tano za maana zilizowekwa ndani: ya kawaida, ya rangi-kuu, ya mafanikio, ya onyo na ya kosa.

## Mambo muhimu ya muunganiko

Baada ya kuingiza mtindo, ongeza `Badge` kwenye nodi ya kuhesabu. Unaposasisha idadi, badilisha maandishi moja kwa moja; unapobadilisha hali, badilisha kategoria kama `Ok`, `Err` n.k., bila haja ya kuanzisha au kujiunga. Unapotumia rangi kuonyesha hali, pia uhifadhi maelezo ya maandishi.

## Mfano wa matumizi

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Maelezo ya madarasa ya muundo

- `.Badge`: umwili wa kioo cha kumta (ume-anzilishwa) (`20px` urefu, `11px` ukubwa wa herufu), unaoonesha `tabular-nums` namba za ukubwa-sawa
- `.Badge.Main`: lebo ya msingi na mstari wa rangi-kuu nyepesi
- `.Badge.Ok`: lebo ya msingi na mstari wa kijani nyepesi
- `.Badge.Warn`: lebo ya msingi na mstari wa ambaa nyepesi
- `.Badge.Err`: lebo ya msingi na mstari wa nyekundu nyepesi
