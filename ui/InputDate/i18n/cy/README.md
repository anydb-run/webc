# Gellir nodi neu ddewis dyddiad, mis a blwyddyn â llaw neu o'r calendr

Dewiswch y graddfa gywirdeb os oes angen. Defnyddiwch `InputDate` ar gyfer y dyddiad gadael, `InputMonth` ar gyfer y mis bilio, a `InputYear` ar gyfer y flwyddyn raddio. Ni chaiff dyddiau na misoedd ffug eu cwblhau ar gyfer misoedd a blynyddoedd.

```js
const departure = InputDate(form)
departure.init('Dyddiad gadael')
```

## Mewnbynnu a dewis

- Nodwch `20280229`, `2028/2/29` neu `2028-2-29`; ar ôl pwysau Enter neu adael y blwch mewnbynnu, dangosir `2028-02-29` yn unffurf. Cadwch y testun gwreiddiol ar gyfer dyddiad annilys a dangoswch rybudd; pwyswch Esc i adfer y gwerth dilys diwethaf.
- Cliciwch y calendr ar y dde neu pwyswch ↓ yn y blwch mewnbynnu i'w agor. Cliciwch y flwyddyn neu'r mis ar y brig i neidio i ddewis, a defnyddiwch y botymau chwith a dde i droi tudalennau. Mae pob wythnos yn dechrau ddydd Llun.
- Defnyddiwch y bysellau cyfeiriad i symud ymhlith celloedd y dyddiad, Page Up a Page Down i droi tudalennau, a Enter neu Space i ddewis. Pwyswch Esc i gau; ni chaiff y gwerth a ddewiswyd ei newid wrth bori.
- Ar y gwaelod, gellir clirio, neu ddewis heddiw, y mis hwn neu'r flwyddyn hon yn ôl dyddiad lleol y dyfais.

## Graddfa gywirdeb a gwerthoedd dychwelyd

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mis bilio')
bill.setVal('2026-06')
graduation.init('Blwyddyn raddio')
graduation.setVal('2024')
```

- Yn ddiofyn, mae'r un modiwl yn allforio `InputDate`, ac yn allforio enwog `InputMonth` a `InputYear`. Mae'r tri phorth yn derbyn cynhwysydd mowntio a `onChange(value)` ddewisol.
- Mae'r gwerthoedd yn `YYYY-MM-DD`, `YYYY-MM`, `YYYY` yn y drefn honno, gyda'r flwyddyn rhwng 0001 a 9999. Pan fydd yn glir, mae'n `''`. Dim ond pan fydd gwerth dilys a gyflwynwyd gan y defnyddiwr yn newid y caiff hysbysiad ei anfon.
- Mae `init(label)` yn diweddaru'r label arnofiol. Gellir ei galw eto wrth newid iaith, gan gadw'r mewnbynnu, y dewis a'r safle pori.
- Mae `setVal(text, notify = false)` yn ysgrifennu a threfnu'r fformat. Os llwyddir, mae'n dychwelyd `true`; os nad yw'n ddilys, mae'n dychwelyd `false` ac yn cadw'r gwerth gwreiddiol. Pan dderbynnir `true`, caiff hysbysiad ei anfon pan fydd y gwerth yn newid.
- Mae `getVal()` yn dychwelyd y gwerth dilys a gyflwynwyd yn ddiwethaf. Mae `input` yn blwch mewnbynnu gwreiddiol, ac yn cefnogi gosod `name`, `required`, `disabled`. I ddarllen y testun gwreiddiol heb ei gyflwyno, defnyddiwch `input.value`.
- Mae `unmount()` yn cau'r calendr ac yn tynnu nodau a gwrando.
