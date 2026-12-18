# Komponenta za prebacivanje kartica (podrška za besšavne udubljenje kutove i trajno spremanje)

Komponenta trake kartica za više platformi, koja podržava čisto prebacivanje navigacije, prilagođeno renderiranje kartica te besprijekorni prikaz kartica s udubljenim kutovima i panelima sadržaja.

## Primjer uporabe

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

## Parametri i povratne vrijednosti

- `dom`：čvor domaćina za montiranje
- `item_li`: niz konfiguracija kartica `[[val, label, renderPanel?, labelRender?], ...]`, pri čemu je `label` fiksno niz znakova, a `labelRender(btn)` služi za ugradnju prilagođenog sadržaja unutar gumba.
- `active_val`：vrijednost zadano odabrane stavke
- `onChange(val)`：povratna funkcija pri promjeni odabrane stavke
- `store_key`：opcionalno ime ključa perzistencije u `localStorage`
- Vraća `[setVal, setLabels, unmount]`: funkcija za aktivno prebacivanje, funkcija za ažuriranje teksta kartice prema položaju `setLabels([label, ...])` te funkcija za čišćenje.
