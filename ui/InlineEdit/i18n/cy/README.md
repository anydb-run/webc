# Golygu un llinell o destun yn ei le

Delfrydol ar gyfer testun byr fel enwau defnyddiwr a llysenwau. Cliciwch ar y pensil neu ddwbl-gliciwch ar y gwerth presennol, bydd y blwch mewnbwn yn disodli'r llinell a dangosir a dewis y testun gwreiddiol. Pwyswch Enter neu gliciwch ar y tŵc i gadw, pwyswch Esc neu gliciwch ar y croes i ganslo. Bydd y drafft yn cael ei gadw os tynnir y ffocws.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Enw defnyddiwr', 'Mae\'r enw defnyddiwr hennyn eisoes wedi\'i ddefnyddio')
```

- Mae `rename(value)` yn derbyn destun wedi'i ddewis heb y gwlithoedd ar y pen a'r tâl. Mae cadw llwyddiannus yn dychwelyd `1`, gwrthod yn dychwelyd `0`, a chamgymeriad rhwydwaith yn cael ei daflu'n syth. Mae'n cefnogi dychweliad asincronig.
- Ni ellir cyflwyno cynnwys gwag. Os nad yw'r cynnwys wedi newid, mae'n cael ei gloi'n syth. Os methu cadw, bydd y mewnbwn yn cael ei gadw ac mae'n bosibl ail-ysgrifennu ar ôl addasu. Dim ond pan fydd y newid gwirioneddol yn llwyddiannus y mae `onSaved(value)` dewisol yn cael ei alw.
- Yr argwain olaf yw `autocomplete` y blwch mewnbwn gwreiddiol, a'r rhagosol yw `off`.
- Mae `init(title, invalid?)` yn diweddaru'r label a'r neges wrthod. Gellir ei alw eto wrth newid iaith, gan gadw'r mewnbwn presennol heb newid.
- Gall botwm allanol alw `start()` i ddechrau golygu. Wrth adael y dudalen, galwch `unmount()`.

Pan fydd sawl blwch mewnbwn yn cael eu cyflwyno gyda'i gilydd, gellir defnyddio `editForm` [EditRow](https://webc.site/zh/ui/EditRow) i fynegi'r ffurflen ar dudalen ar wahân.
