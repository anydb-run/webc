# Štýl odznakov s počtom a stavových piluliek

Čisto štýlová sklenená miniatúrna odznaková kapsula (`.Badge`), ktorá zdieľa sklenený povrch (`--bg-ctl`), vlasové okraje a jemné tiene s `.BtnC`/`.BtnP`; predvolená typografia s číslicami v rovnakej šírke, zabudované sémantické varianty pre bežný, hlavný, úspešný a varovný stav.

## Kľúčové body napojenia

Po doimportovaní štýlov stačí k uzlu počítadla pridať `Badge`. Pri aktualizácii počtu text jednoducho upravte, pri prepínaní stavu vymieňajte triedy ako `Ok`, `Err` a pod. Nie je potrebná inicializácia ani odber. Ak stav vyjadrujete farbou, súčasne ponechajte textové vysvetlenie.

## Príklad použitia

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Popis štýlových tried

- `.Badge`：základná sklenená počítadlová kapsula (výška `20px`), aktivácia číslic v rovnakej šírke cez `tabular-nums`
- `.Badge.Main`：textový štítok s obrysovou hranicou v hlavnej farbe
- `.Badge.Ok`：textový štítok s obrysovou hranicou v zelenej farbe
- `.Badge.Err`：textový štítok s obrysovou hranicou v červenej farbe
