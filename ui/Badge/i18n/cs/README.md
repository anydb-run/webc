# Vzhled odznaků počítadel a stavových pilulek

Minimalistický pilulový odznak čistě se stylem (`.Badge`), ve výchozím nastavení s čísly v monospaceru, s vestavěnými sémantickými variantami pro běžný, hlavní, úspěšný a varovný stav.

## Příklady použití

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Popis stylových tříd

- `.Badge`: Základní šedá zaoblená pilulka s počítadlem, s aktivovaným monospacerem `tabular-nums`
- `.Badge.Main`: Hlavní světle modrá poloprůhledná stavová nálepka
- `.Badge.Ok`: Zelená poloprůhledná nálepka pro pozitivní stav
- `.Badge.Err`: Červená poloprůhledná nálepka pro varování
