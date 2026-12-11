# Izbornik s padajućim popisom od tekućeg stakla

Potpuno funkcionalni, prilagodljivi kontrolnik padajućeg popisa s efektom matiranog stakla, koji podržava dinamičko ažuriranje teksta opcija tijekom rada, navigaciju strelicama s tipkovnice i zatvaranje klikom izvan kontrolnika.

## Primjer uporabe

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za pričvršćivanje
- `opt_li`: popis opcija, prihvaća niz znakova ili dvodimenzionalni niz `[value, label]`
- `val`: zadana odabrana vrijednost
- `onChange(val)`: povratna funkcija pri promjeni opcije
- Vraća `{ setVal, getVal, setOpts, unmount }`: funkcije za postavljanje vrijednosti, dohvaćanje vrijednosti, dinamičko osvježavanje opcija te čišćenje pri odjavi
