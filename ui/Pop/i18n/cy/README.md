# Cydran hysbysiad bwbel arnofiol ysgafn mewn ffurf wydr

Yn gosod bwbeli hysbysiad arnofiol ar y pedair ochr (uchaf, isaf, chwith, dde) o amgylch yr elfen sbarduno; maent yn ymddangos yn llyfn pan fo'r llygoden arno, pan fo ffocws, neu pan gaiff eu actifadu'n rheoledig.

## Enghraifft o ddefnydd

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`: y nod hos i'w gysylltu arno
- `triggerRender(trig)`: yn gosod cynnwys yr ardal sbarduno, yn gallu dychwelyd ffwythiant glanhau
- `popRender(tip)`: yn gosod cynnwys y bwbel, yn gallu dychwelyd ffwythiant glanhau
- `pos`: cyfeiriad y bwbel; cefnogir `'top'`, `'bottom'`, `'left'` a `'right'`, gyda `'top'` yn ddiofyn
- `cls`: enw dosbarth ychwanegol i'w ychwanegu at y nod craidd
- Dychwelir `[setOpen, unmount]`: mae `setOpen(open, extra_cls)` yn cael ei ddefnyddio i agor neu gau'n rheoledig ac i ychwanegu dosbarthiadau cyflwr ychwanegol (fel `'Done'`), tra bod `unmount()` yn cael ei ddefnyddio i ddadgosod a glanhau
