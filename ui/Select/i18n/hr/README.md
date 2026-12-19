# Izbornik s padajućim popisom od tekućeg stakla

Potpuno funkcionalni, prilagodljivi kontrolnik padajućeg popisa s efektom matiranog stakla, koji podržava dinamičko ažuriranje teksta opcija tijekom rada, navigaciju strelicama s tipkovnice i zatvaranje klikom izvan kontrolnika.

## Ključne točke integracije

Stavku označite kao `[value, label, meta?]`. Nakon korisničkog odabira pokreće se `onChange(value)`. Pozivom `setVal(value)` program po zadanom tiho ažurira vrijednost; kada je potrebna sinkronizirana obavijest, proslijedite `setVal(value, true)`. `init(opt_li, val?)` sinkronizirano ažurira opcije i odabranu vrijednost; ako se vrijednost izostavi, zadržava se još uvijek valjani odabir, a u suprotnom odabire se prva stavka. Pri uklanjanju pozovite `unmount()`.

## Primjer uporabe

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za pričvršćivanje
- `opt_li`: popis tuplea s opcijama `[[value, label, meta?], ...]`, `meta` je sekundarni tekst slabijeg istakanja s desne strane, npr. broj članaka, prikazan monospacijiranim brojkama
- `val`: zadana odabrana vrijednost
- Čvorovi opcija nose `data-val` (vrijednost), `.OptTxt` (tekst) i opcionalni `.OptMeta` (sekundarni tekst), što olakšava ponovnu hidrataciju prema DOM-u nakon kloniranja
- `onChange(val)`: povratna funkcija pri promjeni opcije
- `Select(dom, onChange?)` vraća `{ init, setVal, getVal, unmount }`. `getVal()` vraća trenutačnu vrijednost, a `init` ne pokreće `onChange`.
