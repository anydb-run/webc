# Lagan izvorni selektor s padajućim popisom

Lagana kontrola s padajućim popisom koja kombinira prozirni izvorni element `select` s neutralnom oznakom staklastog izgleda, pružajući izvorno iskustvo iskačućeg prozora i na stolnim računalima i na mobilnim uređajima.

## Primjer uporabe

```js
const [setVal, getVal, unmount] = Select(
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
- Vraća `[setVal, getVal, unmount]`: funkcije za postavljanje i dohvaćanje vrijednosti te čišćenje pri uklanjanju
