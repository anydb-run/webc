# @webc.site/rx

Lehká reaktivní primitivní knihovna pro funkční komponenty, založená na návratových hodnotách pole namísto instancí tříd.

Poskytuje kontejner proměnného stavu `val`, odvozenou hodnotu z více zdrojů `calc` a vazbu vedlejších efektů `bind`; celkem jen 30 řádků a žádné externí závislosti.

## Použití

Ukázka pochází z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js):

```js
import { bind, calc, val } from '@webc.site/rx'

// Vytvoření reaktivní hodnoty [funkce pro čtení, funkce pro zápis, funkce pro odběr] a odvozené výpočetní hodnoty
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// Aktualizace zdrojového stavu automaticky spustí přepočítání odvozených hodnot a volání vázaných zpětných vazeb
countSet(3)

// Vyčištění vazeb vedlejších efektů a odběrů odvozených hodnot
unBind()
stopCalc()
```

## Rozhraní

### val

`val(init)` vytvoří kontejner stavu a vrátí trojici `[get, set, sub]`:

- `get()`: načte aktuální hodnotu stavu
- `set(next)`: porovná pomocí `Object.is` a vynechá duplikáty; při změně hodnoty oznámí všem odběratelům a vrátí novou hodnotu
- `sub(fn)`: zaregistruje zpětnou vazbu na změnu `fn(cur)` a vrátí funkci pro zrušení odběru `() => boolean`

### calc

`calc(dep_li, fn)` odvozuje reaktivní hodnotu pouze ke čtení ze seznamu závislých zdrojů a vrátí trojici `[get, stop, sub]`:

- `dep_li`: seznam závislých stavů, kde každý prvek má formu `[get, ..., sub]` jako reaktivní zdroj
- `fn(...values)`: čistá funkce, která přijme aktuální hodnoty všech závislostí a vypočítá odvozený výsledek
- `stop()`: jednorázově zruší odběr ze všech nadřazených závislostí; lze ji zavolat při odinstalování komponenty

### bind

`bind(src, fn)` okamžitě jednou zavolá `fn(src[0]())` s aktuální hodnotou a poté se odebere na následné změny.

Vrací funkci pro zrušení odběru, kterou lze přímo zkombinovat s procesem čištění `unmount()` komponenty.
