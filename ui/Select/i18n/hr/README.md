# Izbornik s padajućim popisom od tekućeg stakla

Potpuno funkcionalni, prilagodljivi kontrolnik padajućeg popisa s efektom matiranog stakla, koji podržava dinamičko ažuriranje teksta opcija tijekom rada, navigaciju strelicama s tipkovnice i zatvaranje klikom izvan kontrolnika.

## Primjer uporabe

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za pričvršćivanje
- `opt_li`: popis tuplea s opcijama `[[value, label, meta?], ...]`, `meta` je sekundarni tekst slabijeg istakanja s desne strane, npr. broj članaka, prikazan monospacijiranim brojkama
- `val`: zadana odabrana vrijednost
- Čvorovi opcija nose `data-val` (vrijednost), `.OptTxt` (tekst) i opcionalni `.OptMeta` (sekundarni tekst), što olakšava ponovnu hidrataciju prema DOM-u nakon kloniranja
- `onChange(val)`: povratna funkcija pri promjeni opcije
- Vraća `{ setVal, getVal, setOpts, unmount }`: funkcije za postavljanje vrijednosti, dohvaćanje vrijednosti, dinamičko osvježavanje opcija te čišćenje pri odjavi
