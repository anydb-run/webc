# Puur CSS-laadanimatie

Door `Load` afzonderlijk te importeren wordt de ringvormige laadanimatie weergegeven. Als de pagina `Lg` al heeft geïmporteerd, worden de kleurstelling en de glasachtergrond ervan overgenomen. U kunt ook `--c-load` gebruiken om de kleur van de ring in te stellen. Het component past zich automatisch aan aan systeeminstellingen die dynamische effecten verminderen en wordt zonder JS gerenderd.

## Belangrijke punten voor integratie

Plaats de `Load`-node in het gebied dat op een reactie wacht. Stel bij het starten van een verzoek de `aria-busy`-eigenschap van de container in. Verwijder na afloop de indicator en herstel de status. Gebruik binnen knoppen `Load Sm` en stel tegelijkertijd de native `disabled`-eigenschap in; de aanroeper bepaalt wanneer deze wordt hersteld.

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
- `.LoadBox` toont de laadanimatie gecentreerd binnen het inhoudsgebied, met een standaard minimale hoogte van `120px`.
- `.LoadBox.LoadFloat` toont de laadanimatie in het midden van het viewport. Dit is geschikt voor de fase waarin de pop-upcode nog niet volledig is gedownload en er nog geen pop-upcontainer op de pagina bestaat. Het blokkeert geen klikken.
