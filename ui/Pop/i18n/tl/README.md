# Magaan na glass-morphism na floating bubble tooltip component

Maaaring ilagay ang prompt bubble sa itaas, ibaba, kaliwa, o kanan ng trigger element. Lumalabas ito kapag na-hover ang mouse o may keyboard focus, at maaaring itago sa pamamagitan ng pag-aalis ng mouse pagkatapos i-click. Kapag kailangang manatiling nakikita ang bubble o makipag-interact sa nilalaman, tawagin ang `setOpen(true)`; pagkatapos, tawagin ang `setOpen(false)` para alisin ang pin.

## Mga Pangunahing Punto sa Pag-integrate

Kailangan ng dalawang render function para lumikha ng trigger area at ng nilalaman ng bubble. Pareho itong maaaring magbalik ng cleanup function. Kapag manu-manong kinokontrol, gamitin ang `setOpen(true, cls)` para buksan at mag-attach ng state class, `setOpen(false)` para isara, at `unmount()` para i-destroy ang parehong area.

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
- `pos`: Direksyon ng pagpapakita, sinusuportahan ang `'top'`, `'bottom'`, `'left'`, `'right'`, default ay `'top'`. Kapag ginamit ang `'start'` o `'end'`, awtomatikong magpaplitan ng gilid ang bubble ayon sa direksyon ng pagsulat ng page.
- `cls`：karagdagang class na idadagdag sa root node
- Magre-return ng `[setOpen, unmount]`：ginagamit ang `setOpen(open, extra_cls)` para sa controlled toggle at pagdaragdag ng status class (hal. `'Done'`), at ang `unmount()` para sa unmount cleanup
