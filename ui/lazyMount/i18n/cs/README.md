# Asynchronní připojení modulů a načítání s opakováním

Nástroj pro asynchronní montáž sandboxu v čistém JS, který během montáže automaticky zobrazuje načítávací animaci [Load](../Load/) vytvořenou čistě v CSS a zajišťuje řešení závodních stavů při dynamickém `import()`, zachycování chyb a vykreslování tlačítka pro opakované kliknutí. Při odmontování navíc automaticky uvolňuje životní cyklus podřízených modulů.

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
