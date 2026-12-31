# Lokální trvalé čtení a zápis klíč-hodnota

Bezpečné zabalení čtení a zápisu řetězců do prohlížečového `localStorage`, kompatibilní s SSR nebo prostředím bez oprávnění k ukládání.

## Klíčové body integrace

Předávejte neprázdný klíč úložiště a řetězec hodnoty. `storeRead(key)` vrací prázdný řetězec, pokud neexistuje žádný záznam nebo není úložiště dostupné. Když je třeba uložit strukturovaná data, způsob kódování si zvolí volající. Různé komponenty používají nezávislé klíče, aby se navzájem nepřepisovaly preference.

## Příklad použití

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exportované rozhraní

- `storeRead(key)`: Přečte řetězcovou hodnotu podle klíče; v prostředí bez ukládání nebo při prázdné hodnotě vrátí prázdný řetězec
- `storeWrite(key, val)`: Zapíše řetězcovou hodnotu podle klíče; pokud je `key` prázdný nebo prostředí podporu nemá, operaci tiše přeskočí
