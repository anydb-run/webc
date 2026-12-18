# Určování stavu klávesnicového vstupu a spouštění pro bezbariérové ovládání

Poskytuje určení editovatelných vstupních prvků a vazbu aktivace klávesnicemi Enter / Space, určenou pro vlastní tlačítka a globální klávesové zkratky.

## Příklady použití

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportované rozhraní

- `isEditable(el)`: Určuje, zda je uzel typu `INPUT`, `TEXTAREA`, `SELECT` nebo editovatelná oblast
- `onKeyTap(el, fn)`: Váže na ne-nativní tlačítkový uzel spuštění klávesami `Enter` a `Space` a vrací funkci pro odvolání vazby
