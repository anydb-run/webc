# Určování stavu klávesnicového vstupu a spouštění pro bezbariérové ovládání

Poskytuje určení editovatelných vstupních prvků a vazbu aktivace klávesnicemi Enter / Space, určenou pro vlastní tlačítka a globální klávesové zkratky.

## Klíčové body integrace

Při integraci klávesnicové aktivace do vlastních ovládacích prvků navážete pomocí `onKeyTap(el, fn)` vazbu na klávesy Enter a Mezerník; při odinstalaci spusťte vrácenou funkci pro odvolání. Nativní tlačítka již klávesnicovou aktivaci podporují. U klávesových zkratek na úrovni stránky lze nejprve pomocí `isEditable(event.target)` vyloučit textová pole.

## Příklady použití

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Exportované rozhraní

- `isEditable(el)`: Určuje, zda je uzel typu `INPUT`, `TEXTAREA`, `SELECT` nebo editovatelná oblast
- `onKeyTap(el, fn)`: Váže na ne-nativní tlačítkový uzel spuštění klávesami `Enter` a `Space` a vrací funkci pro odvolání vazby

## Seznamy, mřížky a karty

- `verticalStep(event)` vrátí `-1` pro klávesu šipky nahoru a `1` pro klávesu šipky dolů.
- `horizontalStep(event, root?)` zpracovává klávesy šipek doleva a doprava podle směru čtení. Ve výchozím případě používá směr dokumentu; při předání kontejneru vychází ze skutečného směru jeho rozvržení.
- Obě funkce blokují pouze výchozí chování příslušných kláves se šipkami. Pro ostatní klávesy, stisky během tvorby znaků ve vstupním režimu a již zpracované události vrátí `0`.
- `cycleIndex(index, delta, size)` cyklicky přechází mezi oběma konci seznamu o krok o velikosti `1` či `-1`. Bez aktuálního výběru začíná u první nebo poslední položky; pro prázdný seznam vrátí `-1`.
