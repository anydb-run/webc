# Merkja leiðsögn með sérsniðanlegu útliti

[Tab](https://webc.site/zh/ui/Tab) og [TabLine](https://webc.site/zh/ui/TabLine) deila samsamt um valdarstöðu og lyklaborðsstýringar. Ef bara merkja leiðsögn er nauðsynleg er hægt að beita þessu beint.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Dagur'], ['week', 'Vika']],
  'day',
  (value, keyboard) => show(value)
)
```

- Hver liður inniheldur í röð gildi, merkingu og valfrjálsa `render(button, label)`. Sýningar-afköll getur skilað hreinsifalli.
- Vinstri og hægri örvataklar skipta um lið í hring. `Home` og `End` velja fyrsta og síðasta lið. Merkjabörn nota `.TabBtn` og fá viðbótar `.A` þegar valin.
- `setVal(value, false)` veldur ekki því að fjórða stikan `onChange(value, keyboard)` sé keyrð við skipti. Fimmta stikan `onSelect(value, index, previous)` er notuð til að samstilla ytri sýn og keyrir einnig við upphafstillingu og hljóðskipti. Undirvísir fyrri liðs við fyrstu köllun er -1.
- Notaðu `setLabels(labels)` til að uppfæra merkingar á staðnum; kallaðu `unmount()` við afmáningu.

## Stikar og útflutningur

- `TabBase(dom, item_li, active_val, onChange, onSelect)` skilar `{ nav, setVal, setLabels, unmount }`. Hver liður í `item_li` er `[value, label = '', render?]`; `render(button, label)` getur skilað hreinsifalli. Ef `active_val` er ekki til staðar er fyrsti liðurinn valinn.
- `onChange(value, keyboard)` er keyrt þegar notandi skiptir um val, og `keyboard` gefur til kynna að skiptið hafi farið fram með lyklaborði. `onSelect(value, index, previous)` er keyrt við upphafstillingu, eftir skipti notanda og eftir hljóðskipti; undirvísir fyrri liðs við upphafstillingu er -1.
- `setVal(value, notify = true, keyboard = false)` uppfærir valt gildi; ef `notify` er falskt er `onChange` ekki kallað. `setLabels(label_li)` uppfærir merkingar eftir undirvísir; liðir sem ekki eru gefnir haldast óbreyttir.
