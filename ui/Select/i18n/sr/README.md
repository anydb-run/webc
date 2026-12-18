# Selektor sa padajućim menijem od tečnog stakla

Kontrolni element lebdelog selektora sa padajućim menijem od matiranog stakla, prilagođen čistom funkcijom, podržava dinamičko ažuriranje teksta opcija u radnom vremenu, prebacivanje strelicama na tastaturi i zatvaranje klikom van.

## Пример употребе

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

## Параметри и повратне вредности

- `dom`: чвор домаћин за монтирање
- `opt_li`: lista tuplova opcija `[[value, label, meta?], ...]`, gde je `meta` pomoćni tekst sa desne strane slabijeg naglaska, npr. broj poglavlja, monospaciranim brojevima
- `val`: подразумевано изабрана вредност
- Čvorovi opcija sadrže `data-val` (vrednost), `.OptTxt` (tekst) i opciono `.OptMeta` (pomoćni tekst), što omogućava ponovno hidriranje prema DOM-u nakon kloniranja
- `onChange(val)`: повратна функција при промени опције
- Vraća `{ setVal, getVal, setOpts, unmount }`: postavljanje vrednosti, preuzimanje vrednosti, dinamičko osvežavanje opcija i funkcija za čišćenje pri uklanjanju
