# Componentă de comutare taburi (cu suport pentru colțuri concave fluide și persistență)

Componentă de bară de taburi cross-platform, care suportă comutarea pură a navigării, taburi dinamice funcționale și o vizualizare a taburilor cu colțuri concave fluide și panouri de conținut.

## Exemplu de utilizare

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

## Parametri și valori returnate

- `dom`: nod gazdă de montare
- `item_li`: matrice de configurare a filelor `[[val, label, renderPanel?], ...]`, unde `label` acceptă șir de caractere sau funcție
- `active_val`: valoarea elementului selectat implicit
- `onChange(val)`: callback la schimbarea elementului selectat
- `store_key`: nume de cheie opțional pentru persistența în `localStorage`
- Returnează `[setVal, setLabels, unmount]`: funcția de comutare activă, funcția de actualizare in-place a textului etichetelor și funcția de curățare
