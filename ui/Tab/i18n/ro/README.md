# Componentă de comutare file (cu panouri opționale și persistență locală)

Componentă de bară de file multiplatformă, care suportă comutarea filelor de navigare pură și vizualizări de file cu panouri de conținut.

## Exemplu de utilizare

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

## Parametri și valori returnate

- `dom`: nod gazdă de montare
- `item_li`: matrice de configurare a filelor `[[val, label, renderPanel?], ...]`, unde `label` acceptă șir de caractere sau funcție
- `active_val`: valoarea elementului selectat implicit
- `onChange(val)`: callback la schimbarea elementului selectat
- `store_key`: nume de cheie opțional pentru persistența în `localStorage`
- Returnează `[setVal, unmount]`: funcția de comutare explicită și funcția de curățare
