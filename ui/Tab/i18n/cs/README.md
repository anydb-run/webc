# Komponenta pro přepínání záložek (s podporou plynulých konkávních rohů a trvalého stavu)

Komponenta panelu karet napříč platformami, podporující čistě navigační přepínání, vlastní vykreslování karet a plynulé zobrazení karet se zaoblenými rohy a obsahovými panely.

## Příklad použití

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

## Parametry a návratové hodnoty

- `dom` : uzel hostitele pro připojení (mount)
- `item_li`: pole s konfigurací karet `[[val, label, renderPanel?, labelRender?], ...]`, `label` je pevně typu řetězec, `labelRender(btn)` slouží k umístění vlastního obsahu do tlačítka
- `active_val` : výchozí hodnota vybrané položky
- `onChange(val)` : volací funkce při změně vybrané položky
- `store_key` : volitelný klíč perzistence v `localStorage`
- Vrací `[setVal, setLabels, unmount]`: funkci pro aktivní přepínání, funkci `setLabels([label, ...])` pro aktualizaci textu karet podle pozice a funkci pro úklid
