# Lehký nativní výběrový seznam

Lehký výběrový prvek, který kombinuje transparentní nativní `select` s neutrálními štítky ve stylu skla a zachovává nativní zážitek vyskakovacího okna na stolních i mobilních zařízeních.

## Příklad použití

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametry a návratové hodnoty

- `dom`: uzel, ke kterému se komponenta připojí
- `opt_li`: seznam možností, podporuje pole řetězců nebo dvourozměrné pole `[value, label]`
- `val`: výchozí vybraná hodnota
- `onChange(val)`: zpětné volání při změně možnosti
- Navrátí `[setVal, getVal, unmount]`: funkce pro nastavení hodnoty, jejího načtení a čištění při odmontování
