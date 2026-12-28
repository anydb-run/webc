# Prebacivanje postavke

Klik na tekst, klik na prekidač ili pritisak razmaknice nakon fokusa mijenja stanje. Prekidač koristi izvorni potvrdni okvir te podržava slanje obrasca, poništavanje i rad tipkovnicom.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Već postoji profilna slika')
```

- `Switch(dom, checked, onChange)` zadano je isključen. Kada korisnik promijeni stanje, poziva se neobavezna funkcija `onChange(checked)` kojoj se prosljeđuje Boolean vrijednost.
- `init(text)` postavlja vidljivu oznaku i naziv za čitače zaslona. Može se ponovno pozvati pri promjeni jezika, a stanje prekidača ostaje nepromijenjeno.
- Stanje se čita ili postavlja pomoću `input.checked`. Dodjela u kodu ne pokreće povratni poziv. Postavljanjem `input.disabled = true` prekidač se privremeno onemogućuje.
- Pozivom `unmount()` uklanjaju se čvor i slušatelji događaja.
