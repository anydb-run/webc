# Zoekbaar selectievak voor landen of regio's

Klik om de lijst uit te klappen en direct te kiezen, of voer de naam in de huidige taal, de Engelse naam, de tweecijferige regiocode of het landnummer in om te filteren. Gebruik de pijltjestoetsen en Enter om te bevestigen, en Esc om te annuleren. Het invoerveld toont de gelokaliseerde naam; de callback geeft de stabiele tweecijferige regiocode terug.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` leidt standaard de initiële regio af op basis van de taal van de huidige interface. Bij het wisselen van taal blijven de opties en de ingevoerde zoekterm behouden.
- `input` is een native invoerveld. `getVal()` geeft de bevestigde regiocode terug. `isEditing()` geeft aan dat er wordt gezocht.
- `setVal(code, notify = false)` werkt de selectie bij en triggert standaard geen callback. `unmount()` ruimt de node, de listeners en de taalabonnementen op.
- De selector hergebruikt de toetsenbordinteractie en de virtuele scrollbar van [SelectSearch](https://webc.site/zh/ui/SelectSearch). De [country](https://webc.site/zh/ui/country)-data worden gedeeld met [InputPhone](https://webc.site/zh/ui/InputPhone). Elke regio wordt slechts één keer weergegeven; regio's met een gemeenschappelijk landnummer kunnen afzonderlijk worden geselecteerd.
