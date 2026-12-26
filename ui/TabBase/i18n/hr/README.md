# Navigacija s karticama s prilagodljivim izgledom

[Tab](https://webc.site/zh/ui/Tab) i [TabLine](https://webc.site/zh/ui/TabLine) dijele isti sustav stanja odabira i upravljanja tipkovnicom. Ako treba samo navigacija karticama, mogu se izravno upotrijebiti.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dan'], ['week', 'Tjedan']],
  'day',
  (value, keyboard) => show(value)
)
```

- Svaki element redom sadrži vrijednost, oznaku i opcionalni `render(button, label)`. Povratna funkcija za prikaz može vratiti funkciju za čišćenje.
- Tipke sa strelicama lijevo i desno ciklički mijenjaju odabir, a `Home` i `End` odabiru prvi odnosno posljednji element. Tipke oznaka koriste `.TabBtn`, a pri odabiru dodaje se `.A`.
- `setVal(value, false)` pri prebacivanju ne pokreće četvrti parametar `onChange(value, keyboard)`. Peti parametar `onSelect(value, index, previous)` služi za sinhronizaciju vanjskog prikaza i izvršava se također pri inicijalizaciji i nečujnom prebacivanju. Pri prvom pozivu prethodni indeks iznosi -1.
- Koristite `setLabels(labels)` za ažuriranje oznaka na mjestu, a pri uklanjanju pozovite `unmount()`.

## Parametri i izvozi

- `TabBase(dom, item_li, active_val, onChange, onSelect)` vraća `{ nav, setVal, setLabels, unmount }`. Svaki element u `item_li` oblika je `[value, label = '', render?]`, a `render(button, label)` može vratiti funkciju za čišćenje. Ako `active_val` ne postoji, odabire se prvi element.
- `onChange(value, keyboard)` pokreće se kada korisnik izvrši prebacivanje, a `keyboard` označava da je prebacivanje obavljeno tipkovnicom. `onSelect(value, index, previous)` pokreće se nakon inicijalizacije, korisničkog prebacivanja i nečujnog prebacivanja; pri inicijalizaciji prethodni indeks iznosi -1.
- `setVal(value, notify = true, keyboard = false)` ažurira odabranu vrijednost; ako je `notify` `false`, `onChange` se ne poziva. `setLabels(label_li)` ažurira tekst oznaka prema indeksu, dok se elementi bez zadane vrijednosti ostavljaju nepromijenjeni.
