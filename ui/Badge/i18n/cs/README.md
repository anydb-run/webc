# Vzhled odznaků počítadel a stavových pilulek

Čistě stylový skleněný mikro odznak ve tvaru pilulky (`.Badge`), sdílející s `.BtnC`/`.BtnP` skleněný povrch (`--bg-ctl`), tenký rámeček a jemný stín; výchozí monospacované číslice, vestavěné sémantické varianty pro běžné, hlavní, úspěšné a varovné stavy.

## Klíčové body integrace

Po importu stylu stačí přidat `Badge` k uzlu počítadla. Při aktualizaci počtu jednoduše upravte text; při přepínání stavů vyměňte třídy jako `Ok`, `Err` atd. bez nutnosti inicializace ani odběru. Při vyjadřování stavu barvou současně ponechte i textový popis.

## Příklady použití

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Popis stylových tříd

- `.Badge`: základní skleněný počítací odznak ve tvaru pilulky (výška `20px`), s aktivovanými monospacovanými číslicemi `tabular-nums`
- `.Badge.Main`: textový štítek s obrysem v hlavní barvě
- `.Badge.Ok`: textový štítek s zeleným obrysem
- `.Badge.Err`: textový štítek s červeným obrysem
