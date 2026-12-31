# Komponenta na prepínanie záložiek (podpora plynulých zárezov a perzistentného stavu)

Komponenta panela s záložkami pre viaceré platformy, ktorá podporuje čisté prepínanie navigácie, vlastné vykresľovanie záložiek a plynulý prechod záložiek s konkávnymi rohmi a obsahovým panelom.

Využite [TabLine](https://webc.site/zh/ui/TabLine), ak potrebujete len krátky podčiarkovaný panel záložiek. Obe zdieľajú stav výberu a ovládanie klávesnicou. Šipky doľava a doprava prepínajú cyklicky, `Home` a `End` presunú na začiatok a koniec.

## Kľúčové body napojenia

Každý prvok poskytuje aspoň hodnotu a označenie. Ak potrebujete vlastný obsah, predáte `renderPanel(panel)` a `labelRender(button)`. `setVal(value)` pri zmene hodnoty predvolene spúšťa `onChange(value)`, na synchronizáciu iba rozhrania použite `setVal(value, false)`. Pri odpojení zavolajte `unmount()`.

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
- Šiesty parameter `lazy` má predvolenú hodnotu `false`. Po predaní `true` sa `renderPanel` vykoná až pri prvom výbere každého panela; po prepnutí na iný a návrate sa zachová už zadaný obsah. Ak je potrebné asynchrónne načítanie, spätné volanie panela môže priamo vrátiť čistiacu funkciu z [lazyMount](../lazyMount/).
- Vracia `[setVal, setLabels, unmount]`: funkcia na aktívne prepínanie, funkcia `setLabels([label, ...])` na aktualizáciu textu záložiek podľa pozície a funkcia na uvoľnenie
