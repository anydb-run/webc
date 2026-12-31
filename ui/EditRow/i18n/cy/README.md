# Golygu a chadw ar y llinell wreiddiol

Mae'r ochr chwith yn dangos enw'r maes a'i werth gyfredol; os yw'n wag, dim ond enw'r maes a ddangosir. Cliciwch y pensil i ehangu'r ffurflen, a phwyswch Enter i gadw neu Esc i ganslo. Dilysir meysydd gan [Input](https://webc.site/zh/ui/Input). Pan wrthodir y cyflwyniad neu pan fydd gwall â'r cais, dangosir neges uwchben y botymau gweithredu, gan gadw'r drafft er mwyn ail-geisio.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Dinas')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Y ddinas bresennol', 'Rhowch enw'r ddinas')
```

- Mae `EditRow(dom, value, editor, onSaved?, render?)` yn derbyn y llinell destun gyfredol a'r golygydd. Yn ddiofyn, dangosir fel testun, ond gellir hefyd ddefnyddio `render(dom, value)` i ddangos avatar neu gynnwys eraill, gan ddychwelyd ffwythiant glanhau dewisol.
- Mae `editor(form, value)` yn dychwelyd `[y maes mewnbwn cyntaf, submit, unmount]`. Wrth gyflwyno, galwir `submit()`; os yw'n llwyddiannus, dychwelir llinell ddangos newydd, os yw'n cael ei wrthod, dychwelir `null`, ac mae eithriadau'n cael eu taflu yn uniongyrchol. Cefnogir cyflwyno anghydlynol, ac os yw'n methu, caiff y mewnbwn ei gadw.
- Mae `init(title, invalid?, action?)` yn diweddaru enw'r maes, y neges wrthod a'r awgrym eicon, gan gadw'r cynnwys sy'n cael ei olygu ar y tro. Gall botwm allanol hefyd alw `start(button)` i ddechrau golygu.
- Ar ôl llwyddiant, galwir `onSaved(value)`. Galwir `unmount()` i lanhau'r ffurflen a'r cynnwys a ddangosir; bydd cadwadau a gyflwynwyd eisoes yn dal i hysbysu'r galwr.

## Defnyddio llinell ddangos a ffurflen ar eu pen eu hunain

- Mae `editLine(dom, onEdit, pos?)` yn dychwelyd llinell ddangos. Galwir `init(title, value, action)` i ddiweddaru'r testun. Gellir hongian avatar ar `leading` ar y chwith, a dangosir y gwerth cyfredol yn `current`. Defnyddir [Pop](https://webc.site/zh/ui/Pop) i ddangos awgrymiadau gweithredu ar y pensil, ac yn ddiofyn mae'r safle ar y chwith. Pan fyddwch yn clicio'r pensil, galwir `onEdit`; pan fyddwch yn gadael y dudalen, galwir `unmount()`.
- Mae `editForm(dom, editor, value, onSaved, onCancel)` yn hongian y ffurflen o fewn y cynhwysydd a benodir, ac yn dychwelyd `[init, unmount]`. Galwir `init(invalid)` i osod y neges wrthod. Gall yr golygydd dderbyn trydydd argymhyniad ar gyfer botwm cadw, a gosod `disabled` cyn i'r cynnwys fod yn barod.
- Pan nad oes angen ond newid llinell fer o destun, gellir defnyddio [InlineEdit](https://webc.site/zh/ui/InlineEdit) yn uniongyrchol.
