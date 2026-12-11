# Štýl odznakov s počtom a stavových piluliek

Čisto štýlový minimalistický odznak v tvare pilulky (`.Badge`) s predvolenou typografiou číslic s pevnou šírkou a integrovanými sémantickými variantmi pre bežný, hlavný, úspešný a varovný stav.

## Príklad použitia

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Popis štýlových tried

- `.Badge`: základná sivá zaoblená pilulka s počítadlom, s aktívnou typografiou číslic s pevnou šírkou `tabular-nums`
- `.Badge.Main`: hlavná modrá polopriehľadná stavová štítka
- `.Badge.Ok`: zelená polopriehľadná pozitívna štítka
- `.Badge.Err`: červená polopriehľadná varovná štítka
