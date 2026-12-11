# Selektor sa padajućim menijem od tečnog stakla

Kontrolni element lebdelog selektora sa padajućim menijem od matiranog stakla, prilagođen čistom funkcijom, podržava dinamičko ažuriranje teksta opcija u radnom vremenu, prebacivanje strelicama na tastaturi i zatvaranje klikom van.

## Пример употребе

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Параметри и повратне вредности

- `dom`: чвор домаћин за монтирање
- `opt_li`: листа опција, подржава низ стрингова или дводимензионални низ у облику `[value, label]`
- `val`: подразумевано изабрана вредност
- `onChange(val)`: повратна функција при промени опције
- Vraća `{ setVal, getVal, setOpts, unmount }`: postavljanje vrednosti, preuzimanje vrednosti, dinamičko osvežavanje opcija i funkcija za čišćenje pri uklanjanju
