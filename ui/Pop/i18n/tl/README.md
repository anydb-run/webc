# Magaan na glass-morphism na floating bubble tooltip component

Magkakabit ang apat-direksyon (itaas, ibaba, kaliwa, kanan) na floating tooltip bubble sa paligid ng trigger element; makinis itong lilitaw kapag may hover, focus, o controlled activation.

## Halimbawa ng paggamit

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Mga parameter at return value

- `dom`：host node para sa pag-mount
- `triggerRender(trig)`：mag-mount ng nilalaman sa trigger area at maaaring mag-return ng cleanup function
- `popRender(tip)`：mag-mount ng nilalaman sa bubble at maaaring mag-return ng cleanup function
- `pos`：direksyon ng pagpapakita; sinusuportahan ang `'top'`, `'bottom'`, `'left'`, `'right'`, default ay `'top'`
- `cls`：karagdagang class na idadagdag sa root node
- Magre-return ng `[setOpen, unmount]`：ginagamit ang `setOpen(open, extra_cls)` para sa controlled toggle at pagdaragdag ng status class (hal. `'Done'`), at ang `unmount()` para sa unmount cleanup
