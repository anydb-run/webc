# Lehká skleněná komponenta plovoucích bublinových tipů

Tipové bubliny lze umístit nad, pod, vlevo nebo vpravo od spouštěcího prvku. Zobrazí se při najetí myší nebo při zaměření klávesnicí; skryjí se po kliknutí a odchodu myši. Pokud chcete bublinu udržet viditelnou nebo s jejím obsahem interagovat, zavolejte `setOpen(true)`; po skončení zavolejte `setOpen(false)` pro zrušení pevného přichycení.

## Klíčové body integrace

Jsou potřeba dvě renderovací funkce – jedna vytvoří spouštěcí oblast, druhá obsah bubliny. Obě mohou vrátit funkci pro úklid. Při ručním ovládání otevřete a přidáte stavový styl pomocí `setOpen(true, cls)`, zavřete pomocí `setOpen(false)` a uvolníte obě oblasti pomocí `unmount()`.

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
- `pos`: směr vyskakování; podporovány jsou hodnoty `'top'`, `'bottom'`, `'left'` a `'right'`, výchozí je `'top'`. Při použití `'start'` nebo `'end'` se bublina podle směru psaní stránky automaticky přepne na opačnou stranu.
- `cls`: Dodatečná třída přidávaná ke kořenovému uzlu
- Vrací `[setOpen, unmount]`: `setOpen(open, extra_cls)` slouží k řízenému zapnutí/vypnutí a přidání stavové třídy (např. `'Done'`), `unmount()` slouží k odinstalaci a vyčištění
