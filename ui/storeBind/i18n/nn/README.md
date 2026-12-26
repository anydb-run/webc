# To-vegs binding mellom lokal lagring og sidestatus

Bind ein streng til eit nøkkelnamn i nettlesaren. Gjenbruk [store](https://webc.site/zh/ui/store) for å lese og skrive i localStorage, [rx](https://webc.site/zh/ui/rx) for å synkronisere instansar på same side, og [dom](https://webc.site/zh/ui/dom) for å dele storage-overvaking på tvers av faneblad.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` tek imot eit ikkje-tomt nøkkelnamn og ein oppdateringsfunksjon. Ved første binding blir `apply(value)` kalla med ein gong. Dersom det ikkje finst nokon post, eller lagringa ikkje er tilgjengeleg, blir ei tom streng sendt inn.
- `save(value)` skriv inn strengen og varslar andre bindingar med same namn, men skriv ikkje verdien tilbake til utløysaren. Dersom verdien er den same som før, blir det ikkje sendt noko varsel. Ved endring eller sletting av postar på tvers av faneblad blir nøkkelen lese på nytt.
- Bruk ulike nøkkelnamn for ulike felt. Sjølv når lagringa ikkje er tilgjengeleg, kan dei montera instansane på den gjeldande sida framleis synkroniserast.
- `unbind()` opphevar bindinga og deaktiverer skrivfunksjonen som vart returnert denne gongen. Kan kallast fleire gonger.
