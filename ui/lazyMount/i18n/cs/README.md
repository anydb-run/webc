# Asynchronní připojení modulů a načítání s opakováním

Při načítání se okamžitě zobrazí [Load](../Load/), při selhání se zobrazí tlačítko pro znovuzkoušení. Po odmontování se zpožděné výsledky ignorují.

## Klíčové body integrace

Povinné parametry jsou hostitel a `loader(signal)`. Loader vrátí modul, jehož výchozí funkce přijímá hostitele a může vrátit funkci pro odmontování. Po úspěšném načtení nebo zobrazení tlačítka pro znovuzkoušení se provede volitelná `onReady()`. `errTextGet()` poskytuje text pro tlačítko znovuzkoušení. Po volání funkce pro odmontování se zpožděné moduly již nemontují.

## Příklad použití

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Načítání selhalo, klikněte pro opakované načítání'
)
```

## Parametry a návratové hodnoty

- `host`：Uzel kontejneru pro připojení
- `loader`：Funkce pro načítání modulu vracející Promise `() => import(...)`, která musí výchozím způsobem exportovat `(dom) => unmount`
- `onReady`：Volitelný callback spuštěný po úspěšném připojení nebo vykreslení tlačítka pro opakované načítání
- `errTextGet`：Volitelná funkce pro načtení textu chyby `() => string`
- Vrací funkci `unmount()` pro vyčištění – zruší rozpracované načítání a odinstaluje již připojené podřízené zobrazení

## Současné načítání modulů a dat

`lazyView(host, load, render, failed?, onReady?, target?)` zobrazuje stav čekání ve specializovaném kontejneru. Při každém pokusu se do `load` předá nový `AbortSignal`. Po úspěchu se zavolá `render(result)`, který může vrátit funkci pro úklid. Pro vlastnoruční tlačítko znovuzkoušení předejte `failed(button, host)`. `target` určuje uzel pro označení zaneprázdněného stavu.

V renderovací callback komponenty [Box](../Box/) zavolejte `lazyDialog(card, load, render, failed?)`. Okamžitě se dialogové okno zaměří a nastaví se `aria-busy`. Vrácenou funkci pro úklid předávejte dialogovému oknu; při zavření se tak požadavek zruší.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
