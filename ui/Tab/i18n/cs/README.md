# Komponenta přepínání záložek (podporuje volitelné panely a lokální perzistenci)

Křížplatformová komponenta lišty záložek, podporuje přepínání čistě navigačních záložek i pohledy záložek s obsahovými panely.

## Příklad použití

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

## Parametry a návratové hodnoty

- `dom` : uzel hostitele pro připojení (mount)
- `item_li` : pole konfigurace záložek `[[val, label, renderPanel?], ...]`, kde `label` přijímá řetězec nebo funkci
- `active_val` : výchozí hodnota vybrané položky
- `onChange(val)` : volací funkce při změně vybrané položky
- `store_key` : volitelný klíč perzistence v `localStorage`
- Vrací `[setVal, unmount]` : funkce pro aktivní přepnutí a funkce pro úklid
