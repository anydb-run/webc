# Puur CSS-laadanimatie

Een lichtgewicht, puur op stijl gebaseerd ringvormig laadanimatiecomponent, gebouwd op de `Lg`-ontwerptokens. Standaard wordt een ingetogen, neutrale grijstint gebruikt (overschrijfbaar via `--c-load`). Past zich automatisch aan aan instellingen voor verminderde beweging; er is geen JS-runtime-export.

## Gebruiksvoorbeeld

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Omschrijving van stijlklassen

- `.Load`: Standaard ringvormige laadindicator van `24x24px`
- `.Load.Sm`: Compacte laadindicator van `16x16px` voor inline gebruik of knopformaat
- `.Load.Big`: Opvallende laadindicator van `36x36px`
- `.LoadBox`: Centraal geplaatste placeholder-container (standaard minimale hoogte `120px`), veelal gebruikt als voorlopige opvulling voordat asynchrone inhoud wordt gemonteerd
