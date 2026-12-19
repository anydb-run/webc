# Stilar for teljemerke og statuspiller

Rein stilistisk glasjamn mikroskopisk pillamerke (`.Badge`), som deler glasoverflate (`--bg-ctl`), hårfine ramar og mjuke skuggar med `.BtnC`/`.BtnP`. Standard monospesifikk sifferutforming, med innebygde semantiske variantar for standard, hovudfarge, suksess og åtvaring.

## Viktige punkt ved integrering

Etter at stilen er importert, legg berre `Badge` til på teljerenoden. Når talet skal oppdaterast, endrar du berre teksten; når tilstanden skal skiftast, byter du til klassar som `Ok`, `Err` osv. Du treng ikkje initialisere eller abonnere. Når fargar blir brukte for å vise tilstand, skal du òg behalde den skriftlege forklaringa.

## Bruksempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Føringar for stilklassar

- `.Badge`: Grunnleggjande glasjamn tellepill (`20px` høgt), med aktivert `tabular-nums` for monospesifikk siffer
- `.Badge.Main`: Merke med hovudfargekontur og tekst
- `.Badge.Ok`: Merke med grønn kontur og tekst
- `.Badge.Err`: Merke med raud kontur og tekst
