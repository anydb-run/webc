# Breyttu á upprunalegu línunni og vistaðu

Vinstri birtast nafn reitsins og núverandi gildi; við tómt gildi birtist aðeins nafn reitsins. Smelltu á blýantinn til að opna eyðublaðið, ýttu á Enter til að vista eða Esc til að hætta. Gildisvottun reitsins er unnin af [Input](https://webc.site/zh/ui/Input). Ef sendingu er hafnað eða beiðni veldur undantekningu birtist tilkynning ofan við aðgerðarhnappana og drögum er haldið til að hægt sé að reyna aftur.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Borg')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Núverandi borg', 'Sláðu inn borgarnafn')
```

- `EditRow(dom, value, editor, onSaved?, render?)` tekur við núverandi streng og ritstýringu. Sem standard er gildið sýnt sem texti, en einnig má nota `render(dom, value)` til að sýna t.d. prófílmynd; fallið skilar valfrjálsu hreinsunarfalli.
- `editor(form, value)` skilar `[fyrsta innslagsreiti, submit, unmount]`. Við sendingu er `submit()` kallað; við árangur skilar það nýjum sýnistrengi, við höfnun `null` og við undantekningu er hún send beint áfram. Ósamhliða sending er studd og innslegið varðveist eftir mistök.
- `init(title, invalid?, action?)` uppfærir nafn reitsins, höfnunartilkynninguna og tákntilkynninguna en varðveitir efnisbreytingar sem eru í gangi. Hnappur utan reitsins getur einnig kallað `start(button)` til að hefja ritun.
- Eftir árangur er `onSaved(value)` kallað. Með því að kalla `unmount()` eru eyðublaðið og sýnilegt efni hreinsuð, en tilkynning um þegar vistað gildi berist samt viðkomandi aðila.

## Notaðu sýnilínu og eyðublað sérstaklega

- `editLine(dom, onEdit, pos?)` skilar sýnilínu. Með því að kalla `init(title, value, action)` er texti uppfærður. `leading` vinstra megin getur hýst prófílmynd en `current` sýnir núverandi gildi. Blýanturinn notar [Pop](https://webc.site/zh/ui/Pop) til að sýna aðgerðarupplýsingar, sem birtast sem standard vinstra megin. Smellur á blýantinn kallar `onEdit` en yfirfærsla frá síðunni kallar `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` festir eyðublað í tiltekna umgjörð og skilar `[init, unmount]`. Með því að kalla `init(invalid)` er höfnunartilkynning stillt. Ritstýringin getur tekið þriðja viðmiðun fyrir vistunahnappinn, sem má stilla á `disabled` þar til efnið er tilbúið.
- Þegar aðeins er breytt einni stuttri textalínu má beint nota [InlineEdit](https://webc.site/zh/ui/InlineEdit).
