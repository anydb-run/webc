# Componentă ușoară de bule de notificare suspendate în sticlă

Afișează bule de notificare suspendate în cele patru direcții (sus, jos, stânga, dreapta) în jurul elementului declanșator, care devin vizibile treptat la trecerea cursorului, la focalizare sau la activare controlată.

## Exemplu de utilizare

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parametri și valori returnate

- `dom`：nodul gazdă pentru montare
- `triggerRender(trig)`：montează conținutul zonei de declanșare și poate returna o funcție de curățare
- `popRender(tip)`：montează conținutul bulei de notificare și poate returna o funcție de curățare
- `pos`：direcția de afișare, acceptând `'top'`, `'bottom'`, `'left'`, `'right'`, valoarea implicită fiind `'top'`
- `cls`：clase suplimentare adăugate nodului rădăcină
- Returnează `[setOpen, unmount]`：`setOpen(open, extra_cls)` este folosit pentru comutare controlată și adăugarea claselor de stare suplimentare (de ex. `'Done'`), iar `unmount()` este folosit pentru dezinstalare și curățare
