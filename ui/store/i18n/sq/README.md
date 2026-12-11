# Lexim-shkrim lokal i qëndrueshëm i çelës-vlerave

Mbrojtje e sigurt e leximit dhe shkrimit të vargjeve në `localStorage` të shfletuesit, e përputhshme me SSR ose mjedise pa të drejtë ruajtjeje.

## Shembull përdorimi

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Interfaçat e eksportuara

- `storeRead(key)`: Lexon vlerën e vargut sipas çelësit; nëse mjedisi nuk mbështet ruajtjen ose vlera është bosh, kthen varg të bosh
- `storeWrite(key, val)`: Shkruan vlerën e vargut sipas çelësit; nëse `key` është bosh ose mjedisi nuk e mbështet, anashkalon heshtur
