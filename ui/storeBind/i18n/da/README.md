# To-vejsbinding af lokal lagring og sidestatus

Bind en streng til et tastenavn i browseren. Genbrug [store](https://webc.site/zh/ui/store) til at læse og skrive til localStorage, [rx](https://webc.site/zh/ui/rx) til at synkronisere instanser på samme side samt [dom](https://webc.site/zh/ui/dom) til at dele storage-lyttere på tværs af faner.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` tager et ikke-tomt nøglenavn og en opdateringsfunktion. Ved den første binding kaldes `apply(value)` straks. Hvis der ikke findes nogen registrering, eller lagringen ikke er tilgængelig, overføres en tom streng.
- `save(value)` skriver strengen og informerer andre bindinger med samme navn, men skriver ikke tilbage til afsenderen. Gentagne værdier udløser ingen meddelelse. Når en ændring eller sletning foretages på tværs af faner, læses nøglen igen.
- Brug forskellige nøglenavne til forskellige felter. Selv når lagringen ikke er tilgængelig, kan allerede monterede instanser på den aktuelle side stadig synkroniseres.
- `unbind()` ophæver bindingen og deaktiverer den skrivefunktion, der blev returneret denne gang. Funktionen kan kaldes gentagne gange.
