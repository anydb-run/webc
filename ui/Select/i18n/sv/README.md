# Lättviktig nativ nedrullningsbar väljare

En lättviktig nedrullningsbar komponent som lagerar en transparent, nativ `select` ovanpå en neutral, glasliknande etikett, och ger en naturlig popup-upplevelse både på skrivbord och mobila enheter.

## Användningsexempel

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrar och returvärden

- `dom`：Värdnoden där komponenten fästs
- `opt_li`：Listan över alternativ, stöder strängarray eller `[value, label]`-tvådimensionell array
- `val`：Förvalt markerat värde
- `onChange(val)`：Callback vid val av nytt alternativ
- Returnerar `[setVal, getVal, unmount]`: funktioner för att sätta värde, hämta värde samt avmontera och städa upp
