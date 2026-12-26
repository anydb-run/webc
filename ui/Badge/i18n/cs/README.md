# Vzhled odznaků počítadel a stavových pilulek

Čistě stylový poloprůhledný skleněný mikro-pill (`.Badge`) kombinující pastelové pozadí, tenký obrys a jemný vrchní reflex, s výchozím formátováním `11px` tabulových číslic a pětí zabudovaných sémantických variant: výchozí, primární, úspěšný, varovný a chybový.

## Klíčové body integrace

Po importu stylu stačí přidat `Badge` k uzlu počítadla. Při aktualizaci počtu jednoduše upravte text; při přepínání stavů vyměňte třídy jako `Ok`, `Err` atd. bez nutnosti inicializace ani odběru. Při vyjadřování stavu barvou současně ponechte i textový popis.

## Příklady použití

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Popis stylových tříd

- `.Badge`: Základní skleněný počítací pill (výška `20px`, velikost písma `11px`), s aktivovaným `tabular-nums` pro tabulové číslice
- `.Badge.Main`: Primární pastelové pozadí a obrys
- `.Badge.Ok`: Zelené pastelové pozadí a obrys
- `.Badge.Warn`: Jantárové pastelové pozadí a obrys
- `.Badge.Err`: Červené pastelové pozadí a obrys
