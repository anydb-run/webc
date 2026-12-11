# Komponenta za prebacivanje kartica (sa podrškom za besprekorne udubljene uglove i perzistenciju)

Višepatformska komponenta trake kartica, sa podrškom za čisto prebacivanje navigacije, funkcionalne dinamičke kartice i prikaz kartica sa besprekornim udubljenim uglovima i panelima sadržaja.

## Primer upotrebe

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametri i povratne vrednosti

- `dom`: domaćinski čvor za montiranje
- `item_li`: niz konfiguracija kartica `[[val, label, renderPanel?], ...]`, pri čemu `label` može biti niz znakova ili funkcija
- `active_val`: vrednost podrazumevano izabrane kartice
- `onChange(val)`: povratna funkcija pri promeni izabrane kartice
- `store_key`: opcionalni ključ za trajno čuvanje u `localStorage`
- Враћа `[setVal, setLabels, unmount]`: функцију за активно пребацање, функцију за ажурирање текста ознака на месту и функцију за чишћење
