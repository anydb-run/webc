# Dvosmjerna veza lokalne pohrane i stanja stranice

U pregledniku veže nizove s nazivom ključa. Ponovno se koriste [store](https://webc.site/zh/ui/store) za čitanje i zapisivanje u localStorage, [rx](https://webc.site/zh/ui/rx) za sinkronizaciju instanci na istoj stranici te [dom](https://webc.site/zh/ui/dom) za dijeljenje storage slušatelja između kartica.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` prima neupražnjen naziv ključa i funkciju za ažuriranje. Pri prvoj vezi odmah se poziva `apply(value)`. Ako zapis ne postoji ili pohrana nije dostupna, proslijeđuje se prazan niz.
- `save(value)` upisuje niz i obavještava ostala povezivanja s istim imenom, ali ne zapisuje natrag kod pokretača. Za ponovljene vrijednosti obavijest se ne šalje. Ako se zapis izmijeni ili obrise u drugom tabu, taj ključ se ponovno učitava.
- Različita polja koriste različita imena ključeva. Ako pohrana nije dostupna, i dalje je moguće sinhronizirati instancije postavljene na trenutačnoj stranici.
- `unbind()` prekida povezivanje i deaktivira funkciju upisa vraćenu ovim pozivom. Može se pozvati ponavljano.
