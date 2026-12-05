# Komponent do przełączania kart (obsługuje opcjonalne panele i lokalną trwałość)

Wieloplatformowy komponent paska z kartami, obsługujący zarówno przełączanie między kartami nawigacyjnymi, jak i widok kart z panelami zawierającymi treść.

## Przykład użycia

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- Zwraca `[setVal, unmount]`: funkcję do ręcznego przełączania oraz funkcję czyszczącą
