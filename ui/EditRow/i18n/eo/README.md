# Redakti kaj konservi en la sama linio

Maldekstre montriĝas la kampnomo kaj la nuna valoro; ĉe malplena valoro montriĝas nur la kampnomo. Klaku la plumon por disvolvi la formularon, premu Reten por konservi aŭ Esc por nuligi. Kampvalidigo estas pritraktata de [Input](https://webc.site/zh/ui/Input). Se submeto rifuziĝas aŭ peto eraras, averto aperas super la agobutonoj, kaj la drafto restas por reprovo.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Urbo')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Loĝurbo', 'Enskribu la urban nomon')
```

- `EditRow(dom, value, editor, onSaved?, render?)` ricevas la nunan subtekston kaj la redaktilon. Defaŭle ĝi montras kiel tekston; per `render(dom, value)` oni ankaŭ povas montri profildisignon ktp., kaj ĝi revenigas eblian purigan funkciumon.
- `editor(form, value)` revenigas `[unua enskraĉejo, submit, unmount]`. Je submeto vokas `submit()`; sukcese revenigas la novan montronsubtekston, rifuzon revenigas `null`, erarojn rekte jetas. Subtenas asinkronan submeton; post malsuko la enskribo restas.
- `init(title, invalid?, action?)` ĝisdatigas la kampnomon, la rifuzan averton kaj la ikonmontruon, kaj konservas la nunan redaktitan enhavon. Ekstera butono ankaŭ povas voki `start(button)` por komenci redaktadon.
- Post sukceso vokas `onSaved(value)`. Voki `unmount()` por purigi la formularon kaj la montran enhavon; jam submetita konservado ankoraŭ sciigas la vokinton.

## Uzi la montrlinion kaj la formularon sendepende

- `editLine(dom, onEdit, pos?)` revenigas la montrlinion. Voki `init(title, value, action)` por ĝisdatigi la tekston. La maldekstra `leading` eblas montigi profildisignon, `current` montras la nunan valoron. La plumo uzas [Pop](https://webc.site/zh/ui/Pop) por montri agan averton; la pozicio defaŭle estas maldekstre. Klako sur la plumo vokas `onEdit`, forlaso de la paĝo vokas `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` montigas formularon en la indikita ujo, revenigas `[init, unmount]`. Voki `init(invalid)` por meti la rifuzan averton. La redaktilo ricevas trian parametron por la konservobutono; antaŭ ol la enhavo pretas, meti `disabled`.
- Kiam modifas nur unu linion de kurta teksto, oni povas rekte uzi [InlineEdit](https://webc.site/zh/ui/InlineEdit).
