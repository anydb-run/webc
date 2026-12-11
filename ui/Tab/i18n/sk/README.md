# Komponenta na prepínanie záložiek (podpora plynulých zárezov a perzistentného stavu)

Nadplatformová zložka záložkového panela, ktorá podporuje čisté prepínanie navigácie, funkčné dynamické záložky a zobrazenie záložiek s plynulými zárezmi a obsahovými panelmi.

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
- `item_li`: pole konfigurácií záložiek `[[val, label, renderPanel?], ...]`, pričom `label` môže byť reťazec alebo funkcia
- `active_val`: hodnota predvolene vybranej položky
- `onChange(val)`: spätné volanie pri zmene vybranej položky
- `store_key`: voliteľný názov kľúča na trvalé uloženie v `localStorage`
- Vracia `[setVal, setLabels, unmount]`: funkcia na aktívne prepínanie, funkcia na aktualizáciu textu štietok na mieste a čistiaca funkcia
