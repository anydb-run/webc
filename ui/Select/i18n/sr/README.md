# Selektor sa padajućim menijem od tečnog stakla

Kontrolni element lebdelog selektora sa padajućim menijem od matiranog stakla, prilagođen čistom funkcijom, podržava dinamičko ažuriranje teksta opcija u radnom vremenu, prebacivanje strelicama na tastaturi i zatvaranje klikom van.

## Кључне тачке приступа

Stavka se predstavlja kao `[value, label, meta?]`. Nakon korisničkog izbora poziva se `onChange(value)`. Poziv `setVal(value)` iz programa podrazumevano tiho ažurira stanje, a za sinhronu notifikaciju prosleđuje se `setVal(value, true)`. `init(opt_li, val?)` sinhrono ažurira opcije i izabranu vrednost: ako se vrednost izostavi, zadržava se i dalje važeći izbor, u suprotnom se bira prva stavka; pri otpremanju poziva se `unmount()`.

## Пример употребе

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Параметри и повратне вредности

- `dom`: чвор домаћин за монтирање
- `opt_li`: lista tuplova opcija `[[value, label, meta?], ...]`, gde je `meta` pomoćni tekst sa desne strane slabijeg naglaska, npr. broj poglavlja, monospaciranim brojevima
- `val`: подразумевано изабрана вредност
- Čvorovi opcija sadrže `data-val` (vrednost), `.OptTxt` (tekst) i opciono `.OptMeta` (pomoćni tekst), što omogućava ponovno hidriranje prema DOM-u nakon kloniranja
- `onChange(val)`: повратна функција при промени опције
- `Select(dom, onChange?)` vraća `{ init, setVal, getVal, unmount }`. `getVal()` čita trenutnu vrednost, `init` ne poziva `onChange`.
