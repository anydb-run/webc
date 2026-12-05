# Egykattintásos másológomb-komponens (sikeres állapotjelzéssel és automatikus visszaállítással)

Platformfüggetlen másoló vezérlő, amely a weben és a Lynxben ugyanazon funkcionális primitívek révén működik.

## Használati példa

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Paraméterek leírása

- `dom`: a csatolás célcsomópontja
- `textGet`: a másolandó szöveget kattintáskor lekérdező függvény `() => string`
- Visszatérési érték: `unmount()` takarítófüggvény, amely megszünteti az eseményeket és a nyelvi feliratkozásokat
