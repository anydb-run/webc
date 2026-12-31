# Stiler for tellingsmerker og statuspiller

Rent stilbasert halvgjenomsiktig glass-mikro-pillemerke (`.Badge`), med blek bunnflate, tynn kantstrek og subtil topp-høylys; standard `11px` monospace-sifertypografi, fem innebygde semantiske varianter: normal, primær, suksess, advarsel og feil.

## Viktige punkter for integrering

Etter at stilen er importert, legger du bare til `Badge` på telleknuten. Når du oppdaterer antallet, endrer du bare teksten direkte. Når du bytter tilstand, bytter du ut klasser som `Ok`, `Err` osv. Ingen initialisering eller abonnement er nødvendig. Når du bruker farger til å uttrykke tilstand, beholder du også den skriftlige beskrivelsen.

## Bruksempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Forklaring av stilklasser

- `.Badge`: grunnleggende glass-tellerkapsel (høyde `20px`, skriftstørrelse `11px`), bruker `tabular-nums` monospace-siffer
- `.Badge.Main`: etikett med primærfargens bleke bunnfarge og kantstrek
- `.Badge.Ok`: etikett med grønn blek bunnfarge og kantstrek
- `.Badge.Warn`: etikett med amber blek bunnfarge og kantstrek
- `.Badge.Err`: etikett med rød blek bunnfarge og kantstrek
