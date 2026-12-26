# Llwytho tabiau gydag ymddangosiad addasadwy

[Tab](https://webc.site/zh/ui/Tab) a [TabLine](https://webc.site/zh/ui/TabLine) yn rhannu'r un cyflwr dewis a gweithrediadau bysellfwrdd. Os oes angen llwytho tabiau yn unig, gallwch eu defnyddio'n uniongyrchol.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Diwrnod'], ['week', 'Wythnos']],
  'day',
  (value, keyboard) => show(value)
)
```

- Mae pob eitem, yn ôl drefn, yn werth, label a'r `render(button, label)` dewisol. Gall yr adlew renderio ddychwelyd swyddogaeth glirio.
- Mae'r bysellau cyfeiriadol chwith a de yn newid yn gylchredol, mae `Home` a `End` yn dewis y cyntaf a'r olaf. Defnyddia botymau tabiau `.TabBtn`, a choswng `.A` wrth eu dewis.
- Pan newidiwch gyda `setVal(value, false)`, nid yw'r pedwerydd paramedr `onChange(value, keyboard)` yn cael ei chael. Defnyddir y pum paramedr `onSelect(value, index, previous)` i syncio golygfa allanol, ac mae'n gweithredu hefyd ar y cychwyn a newid diflin. Mae dangosodddrif yr eitem flaenorol ar gyfer y galw cyntaf yn -1.
- Defnyddiwch `setLabels(labels)` i ddiweddaru labeli ar y safle, ac `unmount()` wrth eu dinistrio.

## Paramedrau ac allforio

- Mae `TabBase(dom, item_li, active_val, onChange, onSelect)` yn dychwelyd `{ nav, setVal, setLabels, unmount }`. Mae pob eitem o `item_li` yn `[value, label = '', render?]`, gall `render(button, label)` ddychwelyd swyddogaeth glirio. Os nad yw `active_val` yn bresennol, caiff yr eitem gyntaf ei ddewis.
- Mae `onChange(value, keyboard)` yn cael ei chael pan newidiwch wrthai, mae `keyboard` yn dangos ei fod yn cael ei newid drwy'r bysellfwrdd. Mae `onSelect(value, index, previous)` yn cael ei chael ar ôl cychwynnu, newid gwrthai a newid diflin, gyda dangosodddrif yr eitem flaenorol wrth cychwynnu yn -1.
- Mae `setVal(value, notify = true, keyboard = false)` yn diweddaru'r gwerth a ddewiswyd; os yw `notify` yn gamarweinyddol, ni galwn `onChange`. Mae `setLabels(label_li)` yn diweddaru testun labeli yn ôl dangosodddrif, ac mae eitemau heb eu darparu yn aros fel y maent.
