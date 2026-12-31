# Di heman rêzikê de sererast bike û biparêze

Li aliyê çepê navê qadê û nirxa heyî tên nîşandan; ji bo nirxên vala tenê navê qadê tê nîşandan. Bi pêlkirina qelemê formê veke, bi Enterê biparêze an bi Escê betale. Piştrastkirina qadan ji aliyê [Input](https://webc.site/zh/ui/Input) ve tê kirin. Dema şandin were redkirin an daxwaz de xeletî hebe, agahdariyek li ser bişkoka çalakiyê tê nîşandan û taslak ji bo ceribandina nû tê parastin.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Bajar')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Bajarê cihbijiştinê', 'Ji kerema xwe navê bajêr binivîse')
```

- `EditRow(dom, value, editor, onSaved?, render?)` rêza heyî ya tekstê û edîtorê werdigire. Bi awayê standardê wekî tekstê tê nîşandan; herwiha bi `render(dom, value)` dikare avatar an naverên din bên nîşandan, û fonksiyoneke paqijkirinê ya vebijarkî vedigere.
- `editor(form, value)` `[qada yekem a têketinê, submit, unmount]` vedigere. Dema şandinê `submit()` tê gazîkirin; di serkeftinê de rêza nû ya nîşandanê vedigere, di redkirinê de `null` vedigere, û di xeletiyê de rasterast exception tê berdan. Şandina asînkron tê piştgirîkirin; piştî têkçûnê têketin tê parastin.
- `init(title, invalid?, action?)` navê qadê, peyama redkirinê û peyama îkonê nû dike, lê naveroka ku tê sererastkirin diparêze. Bişkokeke derveyî jî dikare bi `start(button)` dest bi sererastkirinê bike.
- Piştî serkeftinê `onSaved(value)` tê gazîkirin. Bi gazîkirina `unmount()` form û naveroka nîşandanê tên paqijkirin; parastina ku berê hatiye şandin dîsa jî gazîkerê agahdar dike.

## Rêza nîşandanê û formê bi awayê serbixwe bikar bîne

- `editLine(dom, onEdit, pos?)` rêza nîşandanê vedigere. Bi gazîkirina `init(title, value, action)` nivîs tê nûkirin. `leading` li aliyê çepê dikare avatarê pê ve girêbide, û `current` nirxa heyî nîşan dide. Qelem bi [Pop](https://webc.site/zh/ui/Pop) peyama çalakiyê nîşan dide; cihê wê bi awayê standardê li çepê ye. Bi pêlkirina qelemê `onEdit` tê gazîkirin, û dema ji rûpelê tê derketin `unmount()` tê gazîkirin.
- `editForm(dom, editor, value, onSaved, onCancel)` formê di konteynereke diyarkirî de pê ve girêdide û `[init, unmount]` vedigere. Bi gazîkirina `init(invalid)` peyama redkirinê tê diyarkirin. Edîtor dikare bişkoka parastinê wekî parametreya sêyem werbigire; berî ku naver amade bibe, `disabled` tê danîn.
- Dema ku tenê rêzek kurt a tekstê tê guhertin, dikare rasterast [InlineEdit](https://webc.site/zh/ui/InlineEdit) were bikaranîn.
