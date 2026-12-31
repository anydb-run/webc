# Štýl odznakov s počtom a stavových piluliek

Štýlisticky čisté polopriehľadné sklovné mini pill odznaky (`.Badge`), kombinujúce pastelový podklad, tenký obrys a jemné vrchné zvýraznenie; s výchozí monospačnou typografiou číslic vo veľkosti `11px`, s piatimi vestavanými sémantickými variantmi: bežný, primárny, úspech, varovanie a chyba.

## Kľúčové body napojenia

Po doimportovaní štýlov stačí k uzlu počítadla pridať `Badge`. Pri aktualizácii počtu text jednoducho upravte, pri prepínaní stavu vymieňajte triedy ako `Ok`, `Err` a pod. Nie je potrebná inicializácia ani odber. Ak stav vyjadrujete farbou, súčasne ponechajte textové vysvetlenie.

## Príklad použitia

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Popis štýlových tried

- `.Badge`: základný sklovný pohtový pill odznak (výška `20px`, veľkosť písma `11px`), s povoleným `tabular-nums` pre monospačné číslice.
- `.Badge.Main`: odznak s pastelovým podkladom a obrysom v primárnej farbe.
- `.Badge.Ok`: odznak s pastelovým zeleným podkladom a obrysom.
- `.Badge.Warn`: odznak s pastelovým jantárovým podkladom a obrysom.
- `.Badge.Err`: odznak s pastelovým červeným podkladom a obrysom.
