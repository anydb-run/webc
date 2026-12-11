# Arvutusmärgiste ja olekupillide stiilid

Puhtalt stiilitud minimalistlik pillimärgis (`.Badge`), vaikimisi fikseeritud laiusega numbrite paigutus, sisseehitatud tavapärased, peamised, edukad ja hoiatavad semantilised variandid.

## Kasutusnäide

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Stiiliklasside kirjeldus

- ``.Badge``: põhitoonis hall ümarate nurkadega arvutuspill, kasutab `tabular-nums` fikseeritud laiusega numbreid
- ``.Badge.Main``: peamine sinine kergelt läbipaistev olekusilt
- ``.Badge.Ok``: roheline kergelt läbipaistev positiivne silt
- ``.Badge.Err``: punane kergelt läbipaistev hoiatav silt
