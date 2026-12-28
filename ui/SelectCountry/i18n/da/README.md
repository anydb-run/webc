# Søgbar land- eller regionsvælger

Åbn listen for at vælge direkte, eller indtast navnet på det aktuelle sprog, det engelske navn, en to-cifret regionkode eller et telefonkodenummer for at filtrere. Brug piletasterne og Enter til at bekræfte, og Esc til at annullere. Indtastningsfeltet viser det lokaliserede navn, mens tilbagekaldelsen returnerer en stabil to-cifret regionkode.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` udleder som standard den oprindelige region ud fra grænsefladens aktuelle sprog. Ved sprogskift bevares valget og den indtastede søgetekst.
- `input` er et indbygget indtastningsfelt. `getVal()` returnerer den bekræftede regionkode. `isEditing()` angiver, om der søges.
- `setVal(code, notify = false)` opdaterer valget uden som standard at udløse tilbagekaldelsen. `unmount()` rydder noden, lytterne og sprogabonnementet.
- Vælgeren genbruger tastaturinteraktionen og den virtuelle rullebjælke fra [SelectSearch](https://webc.site/zh/ui/SelectSearch). Den deler [country](https://webc.site/zh/ui/country)-data med [InputPhone](https://webc.site/zh/ui/InputPhone). Hver region vises kun én gang; forskellige regioner med samme kodenummer kan vælges hver for sig.
