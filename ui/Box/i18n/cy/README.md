# Ffenestr fflwch fodi (yn cefnogi masg, botwm cau a chau â Esc)

Dangosir y ffenest pop-up yng nghanol y sgrin, a gellir addasu cynnwys y cerdyn. Cliciwch y botwm cau crwn islaw'r cerdyn neu'r gorchudd i'w chau. Pan fydd sawl ffenest pop-up wedi'i haenu, dim ond y ffenest uchaf y caiff ei chau wrth bwysau `Esc`.

## Cerdyn mewnblanedig

Galwch `boxCard(cls?)` i greu cerdyn sy'n rhannu'r un arddull â'r ffenest pop-up. Defnyddiwch `$add(dom, card)` i'w fewnosod i'r dudalen; y galwr sy'n gosod y cynnwys. Nid oes gan gerdyn mewnblanedig orchudd, botwm cau na gwrando bysellfwrdd, ac mae'n addas ar gyfer rhagolwg ffurflenni.

## Ffenestau pop-up sydd eisoes wedi'u rhwymo

- [Confirm](https://webc.site/zh/ui/Confirm) Arhoswch i'r defnyddiwr gadarnhau drwy `await Confirm(teitl, esboniad)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) Dangoswch ddogfen Markdown drwy `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) Cychwynnir rheoli cyfrifon, ac ar ôl cofrestru'r dulliau mewngofnodi a angenrheir, galwch `await authOpen()` yn uniongyrchol.
- [Captcha](https://webc.site/zh/ui/Captcha) Defnyddiwch `const [, open] = init(load, submit)`, yna galwch `await open()`.
- Mae [I18n](https://webc.site/zh/ui/I18n) a [Search](https://webc.site/zh/ui/Search) yn darparu `i18nOpen` a `searchOpen` yn y drefn honno; ar ôl eu galw, maent yn dychwelyd ffwythiant i'w chau â llaw.

## Arhoswch am weithred y defnyddiwr

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Cadarnhau'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

Pan fydd `boxOpen(render, cls, signal?, dom?)` yn galw `done()`, mae'n nodi bod y defnyddiwr wedi cadarnhau ac yn dychwelyd `true`. Os defnyddir y gorchudd, y botwm cau, `Esc` neu signal atal, mae'n dychwelyd `false`. Wrth gau, caiff y cynnwys ei ddadgosod yn gyntaf, caiff y ffocws gwreiddiol ei adfer, ac yna daw'r arosoi i ben.

## Rheoli ffenestau pop-up a'r canlyniadau

- Mae `boxDialog(render, cls, dom?)` yn dychwelyd `[result, close]`. Galwch `done(value)` i gwblhau a dychwelyd y canlyniad busnes; pan fydd `close()` yn cael ei alw, bydd `await result` yn dychwelyd `false`.
- Mae `boxScope(dialog)` yn dychwelyd `[open, dismiss]`. Arhoswch am y canlyniad drwy `await open(...args)`. Pan fydd y dudalen berthnasol yn cael ei dadgosod, galwch `dismiss()` i gau dim ond y ffenest pop-up a agorwyd ar y dudalen hon; bydd y gweithrediadau busnes sydd eisoes wedi'u cyflwyno yn parhau i weithredu.

## Rheoli cau â llaw

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Cynnwys cyfleuad')
  $add(card, title)
  return () => {}
})
```

## Disgrifiad o'r paramedrau

- Mae'r allforio rhagosodedig `Box(render, dom?, cls?, onClose?, closable?)` yn dychwelyd y ffwythiant cau â llaw `close()`.
- `render(card, boxClose)`：mewnogi cynnwys y ffenestr bop ac yn gallu dychwelyd clo glanhau
- `dom`：Cylchgron y targed i'w hongian, yn defnyddio `$root()` yn ddiofyn
- Ychwanegir at y nodyn gwreiddiol `.Box` fel enw dosbarth ychwanegol (e.e. `Wide` i ffenestr bopio llydan)
- `onClose`: ymchwil adnabod ar ôl cau'r ffenestr bop-up
- `closable`：a yw'n caniatáu cau drwy glicio'r gorchudd, y botwm neu'r allwedd `Esc`；yn `true` yn ddiofyn
