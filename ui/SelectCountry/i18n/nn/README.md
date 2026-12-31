# Søkbart land- eller regionutval

Opna lista og vel direkte, eller skriv inn namnet i gjeldande språk, det engelske namnet, ein to-sifra regionkode eller telefonprefiks for å filtrere. Bruk piltastane og Enter for å stadfeste, Esc for å avbryte. Inndatafeltet viser det lokaliserte namnet, medan tilbakekallet returnerer ein stabil to-sifra regionkode.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` har som standard å stole på det gjeldande grensesnittsspråket for å finne utgangsregionen. Ved skifte av språk ver vala og den pågåande søketeksten bevarte.
- `input` er eit opphavleg inndatafelt. `getVal()` returnerer den stadfesta regionkoden. `isEditing()` viser at det er pågåande søking.
- `setVal(code, notify = false)` oppdaterer valet og utløyser standard ikkje tilbakekallet. `unmount()` ryddar opp i noden, lyttarane og språkabonnementet.
- Veljaren gjenbrukar tastaturinteraksjonen og den virtuelle rullelista til [SelectSearch](https://webc.site/zh/ui/SelectSearch). Deler [country](https://webc.site/zh/ui/country)-data med [InputPhone](https://webc.site/zh/ui/InputPhone). Kvar region vist berre éin gong, og regionar som deler same telefonprefiks kan veljast kvar for seg.
