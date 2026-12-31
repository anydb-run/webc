# To-veis binding mellom lokalt lagring og sidestatus

Bind en streng til et tastenavn i nettleseren. Gjenbruk [store](https://webc.site/zh/ui/store) for å lese og skrive til localStorage, [rx](https://webc.site/zh/ui/rx) for å synkronisere instanser på samme side, samt [dom](https://webc.site/zh/ui/dom) for å dele lagringsovervåking på tvers av faner.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` tar imot et ikke-tomt nøkkelnavn og en oppdateringsfunksjon. Ved første binding kalles `apply(value)` umiddelbart. Hvis det ikke finnes noen registrering, eller lagringen ikke er tilgjengelig, sendes en tom streng.
- `save(value)` skriver en streng og varsler andre bindinger med samme navn, uten å skrive tilbake til kalleren. Duplikerte verdier utløser ikke varsel. Når en post endres eller slettes i en annen fane, leses nøkkelen på nytt.
- Forskjellige felt bruker forskjellige nøkkelnavn. Når lagringen er utilgjengelig, kan montere eksemplarer i gjeldende side likevel synkroniseres.
- `unbind()` opphever bindingen og deaktiverer skrivefunksjonen som returneres. Kan kalles gjentatte ganger.
