# Malpeza glasa-stila ŝvelanta bulo-nota komponanto

Ĉirkaŭ la ekiganto oni montas ŝvelantajn notbulojn en kvar direktoj (supre, malsupre, maldekstre, dekstre); ili glate aperas ĉe superrigardo, fokuso aŭ regata aktivigo.

## Ekzemplo de uzo

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametroj kaj revenvaloroj

- `dom`: la gastiganta nodo por montado
- `triggerRender(trig)`: montas la enhavon de la ekiga zono kaj povas revenigi purigan funkcion
- `popRender(tip)`: montas la enhavon de la notbulo kaj povas revenigi purigan funkcion
- `pos`: la direkto de apero; subtenas `'top'`, `'bottom'`, `'left'` kaj `'right'`, kun `'top'` kiel defaŭlto
- `cls`: kroma klasnomo aldonata al la radika nodo
- Revenas `[setOpen, unmount]`: `setOpen(open, extra_cls)` por regata ŝalto kaj aldono de statklasoj (ekz. `'Done'`), dum `unmount()` por malmontado kaj purigo
