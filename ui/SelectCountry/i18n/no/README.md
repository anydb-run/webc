# Søkbart land- eller regionvelger

Åpne listen for å velge direkte, eller skriv inn navnet på det gjeldende språket, det engelske navnet, en to-sifret regionkode eller et telefonprefiks for å filtrere. Bruk piltastene og Enter for å bekrefte, og Esc for å avbryte. Inndatafeltet viser det lokaliserte navnet, mens tilbakekallet returnerer en stabil to-sifret regionkode.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` utleder som standard den opprinnelige regionen basert på språket i det gjeldende grensesnittet. Ved bytte av språk beholdes valget og den pågående søketeksten.
- `input` er et innebygd inndatafelt. `getVal()` returnerer den bekreftede regionkoden. `isEditing()` angir om det for tiden søkes.
- `setVal(code, notify = false)` oppdaterer valget, uten å utløse tilbakekallet som standard. `unmount()` rydder opp i noden, lytterne og språkabonnementet.
- Velgeren gjenbruker tastaturinteraksjonen og den virtuelle rullelisten fra [SelectSearch](https://webc.site/zh/ui/SelectSearch). Den deler [country](https://webc.site/zh/ui/country)-data med [InputPhone](https://webc.site/zh/ui/InputPhone). Hver region vises bare én gang, og regioner som deler samme telefonprefiks kan velges hver for seg.
