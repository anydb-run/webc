# Komponent do przełączania kart (obsługuje płynne wklęsłe rogi i trwałość)

Wieloplatformowy komponent paska kart, obsługujący czyste przełączanie nawigacyjne, dynamiczne karty oparte na funkcjach oraz widok kart z płynnymi wklęsłymi rogami i panelami z zawartością.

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
- `item_li`: tablica konfiguracji etykiet `[[val, label, renderPanel?], ...]`, w której `label` może być ciągiem znaków lub funkcją
- `active_val`: wartość domyślnie zaznaczonego elementu
- onChange(val): funkcja wywoływana po zmianie zaznaczonego elementu
- `store_key`: opcjonalna nazwa klucza do trwałego przechowywania w `localStorage`
- Zwraca `[setVal, setLabels, unmount]`: funkcję do ręcznego przełączania, funkcję do aktualizacji tekstu etykiet w miejscu oraz funkcję czyszczącą
