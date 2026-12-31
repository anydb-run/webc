# Dropdownselekteerder voor het filteren van kaarten op label

Hydrateer de serverrenderde `.TagFilter`-dropdown (DOM-structuur van `ui/Select`) tot een interactieve `Select`. Na het selecteren van een label worden in de scope de niet-matchinge `.TlCard`-elementen en `.TlYear`-elementen zonder zichtbare kaarten verborgen.

## Integratiepunten

Geef `tagFilter(scope)` de root-node die zowel de filterbalk als de tijdlijnkaarten bevat. Het filter heeft alleen invloed op deze container. Bind het hoofdpaneel en de drawer elk één keer en roep bij vernietiging de desbetreffende opschoonfunctie aan. Een optionele tweede parameter specificeert de aanvankelijk geselecteerde tagwaarde; bij weglating worden alle tags weergegeven.

## Gebruiksvoorbeeld

```js
// De scope, verkregen via serverrendering of klonen, bevat .TagFilter en .TlCard[data-tag]
const un = tagFilter(scope)
```

## Conventies

- Optienodes `.Opt[data-val]`; een lege `data-val` staat voor alle; `.OptTxt` is de labelnaam, optioneel `.OptMeta` voor het aantal artikelen
- Kaarten `.TlCard[data-tag]` bevatten spatiegescheiden label-slugs
- Geeft een onmount-functie terug; kan opnieuw worden aangeroepen op de gekloonde schuifpaneel-inhoud, elk filtert onafhankelijk
