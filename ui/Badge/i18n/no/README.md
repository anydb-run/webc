# Stiler for tellingsmerker og statuspiller

Et minimalistisk glasspillmerke (`.Badge`) som deler glassflaten (`--bg-ctl`), hårtynt kant og myk skygge med `.BtnC`/`.BtnP`, med monospasert tallformatering som standard og innebygde semantiske varianter for normal, primær, suksess og advarsel.

## Viktige punkter for integrering

Etter at stilen er importert, legger du bare til `Badge` på telleknuten. Når du oppdaterer antallet, endrer du bare teksten direkte. Når du bytter tilstand, bytter du ut klasser som `Ok`, `Err` osv. Ingen initialisering eller abonnement er nødvendig. Når du bruker farger til å uttrykke tilstand, beholder du også den skriftlige beskrivelsen.

## Bruksempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Forklaring av stilklasser

- `.Badge`: Grunnleggende glass tellpill (`20px` høy), med `tabular-nums` monospasert tallformatering aktivert
- `.Badge.Main`: Tekstmerke med primærfarget kontur
- `.Badge.Ok`: Tekstmerke med grønn kontur
- `.Badge.Err`: Tekstmerke med rød kontur
