# Stilar for teljemerke og statuspiller

Rein stil halvtransparent glas mikro-pill (`.Badge`), med subtil fargegrunn, tynn kantlinje og let toplys, standard `11px` tabellarisk sifertypografi, innebygga fem semantiske variantar: standard, hovudfarge, suksess, varsel og feil.

## Viktige punkt ved integrering

Etter at stilen er importert, legg berre `Badge` til på teljerenoden. Når talet skal oppdaterast, endrar du berre teksten; når tilstanden skal skiftast, byter du til klassar som `Ok`, `Err` osv. Du treng ikkje initialisere eller abonnere. Når fargar blir brukte for å vise tilstand, skal du òg behalde den skriftlege forklaringa.

## Bruksempel

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Føringar for stilklassar

- `.Badge`: grunn glas talpill (`20px` høgde, `11px` skriftstorleik), `tabular-nums` tabellariske sifre påslått
- `.Badge.Main`: hovudfarge, subtil fargegrunn og merke med kantlinje
- `.Badge.Ok`: grønt, subtil fargegrunn og merke med kantlinje
- `.Badge.Warn`: ambergult, subtil fargegrunn og merke med kantlinje
- `.Badge.Err`: raudt, subtil fargegrunn og merke med kantlinje
