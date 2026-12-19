# Cydran hysbysiad bwbel arnofiol ysgafn mewn ffurf wydr

Gellir gosod y blwch hysbysu uwchben, isod, i'r chwith neu i'r dde o'r elfen ysgogi. Mae'n cael ei ddangos pan fo'r llygodyn yn gorffwys arno neu pan fo'r bysellfwrdd yn ffocysu arno; gellir ei chuddio drwy glicio'r llygodyn ac yna symud ymlaen. Pan fydd angen cadw'r blwch hysbysu i'w weld neu ryngweithio â'i gynnwys, galwch `setOpen(true)`; ar ôl gorffen, galwch `setOpen(false)` i ryddhau'r gosodiad.

## Pwyntiau integreiddio

Mae angen ddwy ffwythiant darlun, un i greu'r ardal ysgogi a'r llall i greu cynnwys y blwch hysbysu. Gall y ddwy ffwythiant ddychwelyd ffwythiant glanhau. Wrth reoli'n ddwylo, defnyddiwch `setOpen(true, cls)` i agor a ychwanegu arddulliau cyflwr, `setOpen(false)` i'w gau, ac `unmount()` i ryddhau'r ddwy ardal.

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
- `pos`: cyfeiriad y blwch hysbysu; mae'n cefnogi `'top', 'bottom', 'left', 'right'`, gyda `'top'` fel rhagosodiad. Pan ddefnyddir `'start'` neu `'end'`, mae'r blwch hysbysu'n newid ochr yn awtomatig yn dilyn cyfeiriad ysgrifennu'r dudalen.
- `cls`: enw dosbarth ychwanegol i'w ychwanegu at y nod craidd
- Dychwelir `[setOpen, unmount]`: mae `setOpen(open, extra_cls)` yn cael ei ddefnyddio i agor neu gau'n rheoledig ac i ychwanegu dosbarthiadau cyflwr ychwanegol (fel `'Done'`), tra bod `unmount()` yn cael ei ddefnyddio i ddadgosod a glanhau
