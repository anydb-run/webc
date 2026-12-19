# Muundo wa alama za kuhesabu na vidonge vya hali

Badoi dogo la dawa la kioo lenye mtindo tu (`Badge`), linaloshiriki uso wa kioo (`--bg-ctl`), ukingo mwepesi na kivuli laini na `BtnC`/`BtnP`; kwa sasa hutumia uandishi wa tarakimu zenye upana sawa, na lina aina za maana za kawaida, rangi kuu, mafanikio na onyo.

## Mambo muhimu ya muunganiko

Baada ya kuingiza mtindo, ongeza `Badge` kwenye nodi ya kuhesabu. Unaposasisha idadi, badilisha maandishi moja kwa moja; unapobadilisha hali, badilisha kategoria kama `Ok`, `Err` n.k., bila haja ya kuanzisha au kujiunga. Unapotumia rangi kuonyesha hali, pia uhifadhi maelezo ya maandishi.

## Mfano wa matumizi

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Maelezo ya madarasa ya muundo

- `Badge`: Badoi la msingi la kioo la kuhesabu (urefu wa `20px`), linalowashia `tabular-nums` kwa tarakimu zenye upana sawa
- `Badge.Main`: Lebo ya maandishi yenye ukingo wa rangi kuu
- `Badge.Ok`: Lebo ya maandishi yenye ukingo wa kijani
- `Badge.Err`: Lebo ya maandishi yenye ukingo wa nyekundu
