# Enkelkopieringsknapplikomponent med ikon (med bubbeltext och automatisk återställning)

En kompakt ikonkopieringskontroll som via en flytande bubbeltext visar status vid hovring eller klick och automatiskt återställs efter två sekunder.

## Användningsexempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrivning

- dom: Målnoden som ska monteras
- `textGet()`：funktion som vid varje klick läser texten som ska kopieras och måste returnera en sträng
- Returvärde: `unmount()` städningsfunktion som tar bort händelser, timers och språkprenumerationer
