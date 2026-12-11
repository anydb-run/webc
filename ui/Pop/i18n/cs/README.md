# Lehká skleněná komponenta plovoucích bublinových tipů

Okolo spouštěcího prvku se připojují plovoucí bublinové tipy ve směrech nahoru, dolů, vlevo a vpravo, které se plynule zobrazí při najetí kurzorem, zaměčení nebo řízeném aktivaci.

## Příklad použití

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametry a návratové hodnoty

- `dom`: Uzel hostitele, ke kterému se komponenta připojí
- `triggerRender(trig)`: Vloží obsah spouštěcí oblasti a může vrátit funkci pro vyčištění
- `popRender(tip)`: Vloží obsah bublinového tipu a může vrátit funkci pro vyčištění
- `pos`: Směr zobrazení bubliny; podporované hodnoty `'top'`, `'bottom'`, `'left'`, `'right'`, výchozí `'top'`
- `cls`: Dodatečná třída přidávaná ke kořenovému uzlu
- Vrací `[setOpen, unmount]`: `setOpen(open, extra_cls)` slouží k řízenému zapnutí/vypnutí a přidání stavové třídy (např. `'Done'`), `unmount()` slouží k odinstalaci a vyčištění
