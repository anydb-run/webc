# Komponenta za prebacivanje kartica (podrška za besšavne udubljenje kutove i trajno spremanje)

Komponenta trake s karticama za više platformi, koja podržava isključivo navigacijsko prebacivanje, dinamičke kartice zasnovane na funkcijama te prikaz kartica s besšavnim udubljenim kutovima i panelima s sadržajem.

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
- `item_li`：niz konfiguracija kartica `[[val, label, renderPanel?], ...]`, pri čemu `label` može biti niz znakova ili funkcija
- `active_val`：vrijednost zadano odabrane stavke
- `onChange(val)`：povratna funkcija pri promjeni odabrane stavke
- `store_key`：opcionalno ime ključa perzistencije u `localStorage`
- Povraća `[setVal, setLabels, unmount]`: funkcija za aktivno prebacivanje, funkcija za ažuriranje teksta oznaka na mjestu i funkcija za čišćenje
