# Blwch dewis un dewis sy'n cefnogi chwilio yn ôl enw, cod byr ac alias

Teipiwch allweddair i hidlo opsiynau, defnyddiwch y bysellau saeth a'r allwedd Enter i gadarnhau, neu cliciwch â'r llygoden neu ar sgrin gyffwrdd. Mae Esc yn canslo'r golygu ac yn adfer yr opsiwn gwreiddiol. Wrth adael y blwch mewnbwn, bydd cynnwys sy'n cyfateb yn llawn yn cael ei gadarnhau'n awtomatig. Mae'r haen arnofio yn defnyddio [dropPanel](https://webc.site/zh/ui/dropPanel) i'w leoli, ac mae'r rhestr hir yn ailddefnyddio'r bar sgrolio rhithwir [Scroll](https://webc.site/zh/ui/Scroll), gan addasu'r uchder yn ôl y cynnwys ar ôl hidlo.

```js
const city = SelectSearch(form)
city.init('Dinas', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Maes awyr', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- Mae `SelectSearch(dom, onChange?, anchor?)` yn cael ei osod y tu mewn i `dom`. Pan fydd y defnyddiwr yn cadarnhau opsiwn newydd, gelwir `onChange(value)`. Mae'r haen arnofio yr un lled â'r blwch mewnbwn yn ddiofyn, ond gellir hefyd trosglwyddo rhes ffurflen gyfansawdd fel elfen alinio.
- Mae `init(label, item_li, value?)` yn diweddaru'r label a'r opsiynau yn eu lle. Mae pob eitem yn `[gwerth unigryw, enw, cod byr?, rhestr enwau eraill?]`, mae pob maes yn defnyddio llinynnau, ac mae'r rhestr enwau eraill yn arae o linynnau. Mae'r enw yn cefnogi cydweddu rhannol, ac mae'r cod byr a'r enwau eraill yn cefnogi cydweddu rhagddodiad. Wrth osod cod byr, ar ôl ei ddewis dangosir y cod byr, a bydd yr enw yn arnofio uwchben.
- Pan hepgorir `value`, cedwir y dewis cyfredol; os yw'n annilys, dewisir yr eitem gyntaf. Bydd rhestr wag yn analluogi'r blwch mewnbwn. Wrth ddiweddaru'r rhestr, cedwir y gair allweddol sy'n cael ei deipio.
- `input` yw'r blwch mewnbwn brodorol. Mae `getVal()` yn dychwelyd y gwerth a gadarnhawyd, ac yn dychwelyd llinyn gwag pan fydd y rhestr yn wag. Mae `isEditing()` yn golygu bod mewnbwn heb ei gadarnhau ar hyn o bryd.
- Mae `setVal(value, notify = false)` yn gosod yr opsiwn, ac nid yw'n sbarduno'r alwad yn ôl yn ddiofyn. Anwybyddir gwerthoedd nad ydynt yn bodoli.
- Mae `unmount()` yn cau'r haen arnofio ac yn glanhau nodau, gwrandawyr a thanysgrifiadau iaith.
