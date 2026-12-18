# Komponent do przełączania kart (obsługuje płynne wklęsłe rogi i trwałość)

Wieloplatformowy komponent paska kart, obsługujący czyste przełączanie nawigacji, niestandardowe renderowanie kart oraz płynny widok kart o wklęsłych rogach z panelami treści.

## Przykład użycia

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

## Parametry i wartości zwracane

- `dom`: węzeł nadrzędny do zamontowania
- `item_li`: tablica konfiguracji kart `[[val, label, renderPanel?, labelRender?], ...]`, `label` jest stałym ciągiem znaków, `labelRender(btn)` służy do osadzania niestandardowej zawartości w przycisku.
- `active_val`: wartość domyślnie zaznaczonego elementu
- onChange(val): funkcja wywoływana po zmianie zaznaczonego elementu
- `store_key`: opcjonalna nazwa klucza do trwałego przechowywania w `localStorage`
- Zwraca `[setVal, setLabels, unmount]`: funkcję aktywnego przełączania, funkcję aktualizacji tekstu kart według pozycji `setLabels([label, ...])` oraz funkcję czyszczącą.
