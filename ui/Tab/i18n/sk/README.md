# Komponenta na prepínanie záložiek (podpora plynulých zárezov a perzistentného stavu)

Komponenta panela s záložkami pre viaceré platformy, ktorá podporuje čisté prepínanie navigácie, vlastné vykresľovanie záložiek a plynulý prechod záložiek s konkávnymi rohmi a obsahovým panelom.

## Príklad použitia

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

## Parametre a návratové hodnoty

- `dom`: uzol, do ktorého sa komponenta namontuje
- `item_li`: pole konfigurácie záložiek `[[val, label, renderPanel?, labelRender?], ...]`, `label` je pevne daný ako reťazec, `labelRender(btn)` slúži na zavesenie vlastného obsahu do tlačidla
- `active_val`: hodnota predvolene vybranej položky
- `onChange(val)`: spätné volanie pri zmene vybranej položky
- `store_key`: voliteľný názov kľúča na trvalé uloženie v `localStorage`
- Vracia `[setVal, setLabels, unmount]`: funkcia na aktívne prepínanie, funkcia `setLabels([label, ...])` na aktualizáciu textu záložiek podľa pozície a funkcia na uvoľnenie
