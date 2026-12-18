# Ffenestr fflwch fodi (yn cefnogi masg, botwm cau a chau â Esc)

Haen modal gwydr wnanog wedi'i chanolbwyntio, sy'n cefnogi cynnwys cerdyn addasadwy, glicio'r gorchudd a chau â'r allwedd fuan `Esc`。

## Enghraifft o ddefnydd

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Cynnwys cyfleuad')
  $add(card, title)
  return () => {}
})
```

## Disgrifiad o'r paramedrau

- `render(card, boxClose)`：mewnogi cynnwys y ffenestr bop ac yn gallu dychwelyd clo glanhau
- `dom`：Cylchgron y targed i'w hongian, yn defnyddio `$root()` yn ddiofyn
- Ychwanegir at y nodyn gwreiddiol `.Box` fel enw dosbarth ychwanegol (e.e. `Wide` i ffenestr bopio llydan)
- `onClose`: ymchwil adnabod ar ôl cau'r ffenestr bop-up
- `closable`：a yw'n caniatáu cau drwy glicio'r gorchudd, y botwm neu'r allwedd `Esc`；yn `true` yn ddiofyn
