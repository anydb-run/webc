# Komponenta pro přepínání záložek (s podporou plynulých konkávních rohů a trvalého stavu)

Multiplatformní komponenta panelu záložek, která podporuje čisté navigační přepínání, dynamické záložky založené na funkcích a zobrazení záložek s plynulými konkávními rohy a obsahovými panely.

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
- `item_li` : pole konfigurace záložek `[[val, label, renderPanel?], ...]`, kde `label` přijímá řetězec nebo funkci
- `active_val` : výchozí hodnota vybrané položky
- `onChange(val)` : volací funkce při změně vybrané položky
- `store_key` : volitelný klíč perzistence v `localStorage`
- Vrací `[setVal, setLabels, unmount]`: funkce pro aktivní přepnutí, funkce pro aktualizaci textu štítků na místě a funkce pro úklid
