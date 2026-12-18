# Kontejner za prikaz koda svijetle boje i kopiranje jednim klikom

Kodni blokovi i okviri za komande u jednom retku s blagim staklastim prijelazom te ugrađenom ikonom `Copy` za kopiranje.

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
