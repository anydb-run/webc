# Lagana komponenta za leteće mjehuriće s obavijestima u staklastom stilu

Montaža letećih mjehurića s obavijestima u četiri smjera (gore, dolje, lijevo, desno) oko elementa aktivacije; glatko se pojavljuju pri prelijetanju, usredotočenju ili kontroliranoj aktivaciji.

## Primjer uporabe

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametri i povratne vrijednosti

- `dom`: čvor domaćin za montažu
- `triggerRender(trig)`: montira sadržaj područja aktivacije i može vratiti funkciju za čišćenje
- `popRender(tip)`: montira sadržaj mjehurića i može vratiti funkciju za čišćenje
- `pos`: smjer prikazivanja; podržane su vrijednosti `'top'`, `'bottom'`, `'left'` i `'right'`, a zadana je `'top'`
- `cls`: dodatna klasa koja se pridodaje korijenskom čvoru
- Povratna vrijednost je `[setOpen, unmount]`: `setOpen(open, extra_cls)` služi za kontrolirano uključivanje/isključivanje i pridodavanje statusnih klasa (poput `'Done'`), a `unmount()` za deinstalaciju i čišćenje
