# Skirtukų naršymas su pritaikomu vaizdu

[Tab](https://webc.site/zh/ui/Tab) ir [TabLine](https://webc.site/zh/ui/TabLine) dalijasi ta pačia pasirinkimo būsena ir klaviatūros valdymu. Jei reikia tik skirtukų naršymo, galima naudoti tiesiogiai.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'Diena'], ['week', 'Savaitė']],
  'day',
  (value, keyboard) => show(value)
)
```

- Kiekvienas elementas nuosekliai apima vertę, žymę ir neprivalomą `render(button, label)`. Atvaizdavimo grąžinamasis kvietimas gali grąžinti valymo funkciją.
- Kairės ir dešinės krypties klavišai ciklinai perjungia, o `Home` ir `End` pasirenka pirmąjį ir paskutinį. Skirtukų mygtukai naudoja `.TabBtn`, pasirinkus pridedama `.A`.
- `setVal(value, false)` perjungiant nesukelia ketvirtojo parametro `onChange(value, keyboard)`. Penktasis parametras `onSelect(value, index, previous)` skirtas sinchronizuoti išorinį vaizdą; jis taip pat vykdomas inicijuojant ir tyliai perjung
- Naudokite `setLabels(labels)` žymų atnaujinimui vietoje, o atjungiant iškvieskite `unmount()`.

## Parametrai ir eksportas

- `TabBase(dom, item_li, active_val, onChange, onSelect)` grąžina `{ nav, setVal, setLabels, unmount }`. Kiekvienas `item_li` elementas yra `[value, label = '', render?]`, o `render(button, label)` gali grąžinti valymo funkciją. Kai `active_val` nėra, pasirenkamas pirmas elementas.
- `onChange(value, keyboard)` suveikia perjungus vartotojui, o `keyboard` nurodo, kad perjungimas atliktas klaviatūra. `onSelect(value, index, previous)` suveikia po pradinio nustatymo, vartotojo perjungimo ir tylio perjungimo; pradinio nustatymo ankstesnio elemento indeksas yra -1.
- `setVal(value, notify = true, keyboard = false)` atnaujina pasirinktą reikšmę; kai `notify` yra melninga, `onChange` nekviečiama. `setLabels(label_li)` atnaujina žymų tekstą pagal indeksą, o nepateikti elementai lieka nepakitę.
