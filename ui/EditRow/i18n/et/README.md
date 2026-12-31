# Redigeerige algset rida ja salvestage

Vasakul kuvatakse välja nimi ja praegune väärtus; tühja väärtuse korral kuvatakse ainult välja nime. Klõpsake pliiatsil, et laiendada vormi; salvestamiseks vajutage Enterit ja tühistamiseks Esc-i. Väljade valideerimise teostab [Input](https://webc.site/zh/ui/Input). Kui esitamine lükatakse tagasi või tekib päringuviga, kuvatakse teate tegevusnuppude kohal ning mustand säilitatakse uueks prooviks.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Linn')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Praegune linn', 'Palun sisestage linna nimi')
```

- `EditRow(dom, value, editor, onSaved?, render?)` võtab vastu praeguse stringi ja redaktori. Vaikeviisil kuvatakse tekst, kuid `render(dom, value)` abil saab kuvada näiteks avatarit; tagastada saab valikulise puhastusfunktsiooni.
- `editor(form, value)` tagastab `[esimene sisestusväli, submit, unmount]`. Esitamisel kutsutakse esile `submit()`; edukal esitamisel tagastatakse uus kuvamissõne, tagasilükkamise korral `null` ja erand korral visatakse viga edasi. Toetatakse asünkroonset esitamist ning vea korral säilitatakse sisestatud andmed.
- `init(title, invalid?, action?)` uuendab välja nime, tagasilükkamisteadet ja ikooni vihjet, säilitades samal ajal redigeerimisel olevat sisu. Ka välisnupp võib kutsuda esile `start(button)` redigeerimise alustamiseks.
- Eduka lõpetamise korral kutsutakse esile `onSaved(value)`. Vormi ja kuvatava sisu puhastamiseks kutsuge esile `unmount()`; juba esitatud salvestusest teavitatakse siiski kutsejõudu.

## Kuvage rida ja vorm eraldi

- `editLine(dom, onEdit, pos?)` tagastab kuvatava rea. `init(title, value, action)` abil saab uuendada teksti. Vasakul asuvale `leading`-ile saab kinnitada avatari, `current` kuvab praegust väärtust. Pliiatsil kasutatakse tegevusvihjete kuvamiseks [Pop](https://webc.site/zh/ui/Pop), mis kuvatakse vaikeviisil vasakul. Pliiatsil klõpsates kutsutakse esile `onEdit` ja lehelt lahkudes `unmount()`。
- `editForm(dom, editor, value, onSaved, onCancel)` kinnitab vormi määratud konteinerisse ja tagastab `[init, unmount]`. `init(invalid)` abil saab määrata tagasilükkamisteate. Redaktor võib võtta vastu kolmanda parameetri – salvestusnupu – ning enne sisu valmimist saab sellele määrata `disabled`。
- Kui muudate ainult üht lühikest tekstirida, võite kasutada otse [InlineEdit](https://webc.site/zh/ui/InlineEdit)。
