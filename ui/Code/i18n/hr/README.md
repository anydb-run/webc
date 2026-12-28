# Kontejner za prikaz koda svijetle boje i kopiranje jednim klikom

Kodni blokovi i okviri za komande u jednom retku s blagim staklastim prijelazom te ugrađenom ikonom `Copy` za kopiranje.

## Ključne točke integracije

Ako se prikazuje samo jedan tekstualni odlomak, upotrijebite `Code(dom, text)`. Oznaku jezika i unutarretkne obrasce možete izostaviti. Kada se naredba promijeni, izravno pozovite `setText(next)`; tipka za kopiranje pročitat će ažurirani sadržaj. Pri uklanjanju blokova koda pozovite `unmount()` kako biste istodobno uklonili i interakciju kopiranja.

## Primjer uporabe

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za pričvršćivanje
- `text`: početna kodna niz, naknadno se ažurira na licu mjesta putem `setText(text)`
- `lang`: opcionalna oznaka jezika
- `inline`: označava uključuje li se kompaktan način rada za komande u jednom retku, zadano `false`
- Povratna vrijednost `[setText, unmount]`: funkcija za ažuriranje sadržaja i funkcija za čišćenje pri uklanjanju
- Ako već postoji čvor s kodom, upotrijebite imenovani izvoz `codeCopy(root, code)` kako biste spremniku dodali tipku za kopiranje. Pozivanjem povratne funkcije za čišćenje možete ukloniti tipku, a da pritom zadržite izvorni kod.
