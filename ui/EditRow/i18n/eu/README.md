# Editatu jatorrizko lerroan eta gorde

Ezkerrean atalen izenak eta uneko balioak agertzen dira; balioa hutsa bada, atalaren izena bakarrik erakusten da. Egin klik laztan-ikonoan formularioa zabaltzeko, eta sakatu Sartu gordetzeko edo Esc bertan behera uzteko. Atalen balidazioa [Input](https://webc.site/zh/ui/Input) osagaiak kudeatzen du. Bidalketa baztertzen bada edo eskaeran akatsik gertatzen bada, mezu bat agertzen da ekintza-botoien gainean, eta zirriborroa gorde egiten da berriro saiatzeko.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Hiria')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Bizi zaren hiria', 'Idatzi hiria')
```

- `EditRow(dom, value, editor, onSaved?, render?)` funtzioak uneko katea eta editorea hartzen ditu argudiotzat. Berez testu gisa erakusten da; hala ere, `render(dom, value)` bidez avatarra edo bestelako edukia erakus daiteke, eta beharrezko garbitze-funtzio bat itzul daiteke.
- `editor(form, value)` funtzioak `[lehen sarrera-kutxa, submit, unmount]` itzultzen du. Bidaltzean `submit()` deitzen da; arrakastaz gero, erakusteko kate berria itzultzen da, baztertuz gero `null`, eta akatsa gertatuz gero salbuespena zuzenean jaurtitzen da. Bidalketa asinkronoa onartzen da, eta huts eginez gero sartutako edukia gorde egiten da.
- `init(title, invalid?, action?)` funtzioak atalaren izena, baztertzeko mezu eta ikonoaren mezu eguneratzen ditu, eta dagoeneko editatzen ari den edukia gorde egiten du. Kanpoko botoiek ere `start(button)` deitu dezakete edizioa hasteko.
- Arrakastaz gero `onSaved(value)` deitzen da. `unmount()` deitzeak formularioa eta erakuspena garbitzen ditu; jada bidalitako gordeketek deitzaileari jakinarazpena bidaltzen diote, hala ere.

## Erakuspen-lerroa eta formularioa bereizita erabiltzea

- `editLine(dom, onEdit, pos?)` funtzioak erakuspen-lerro bat itzultzen du. `init(title, value, action)` deitzeak testua eguneratzen du. Ezkerreko `leading` atalean avatarra manta daiteke, eta `current` atalean uneko balioa erakusten da. Laztan-ikonoak [Pop](https://webc.site/zh/ui/Pop) erabiltzen du ekintzen mezuak erakusteko; mezuak ezkerrean agertzen da berez. Laztan-ikonoan klik egitean `onEdit` deitzen da, eta orrialdea uztean `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` adierazitako edukiontzian formularioa muntatzen du, eta `[init, unmount]` itzultzen du. `init(invalid)` deitu uko-oharra ezartzeko. Editoreak hirugarren parametro gisa gordetze-botoia jaso dezake, eta edukia prest dagoen arte `disabled` ezarri.
- Lerro bakarreko testu labur bat aldatzeko, [InlineEdit](https://webc.site/zh/ui/InlineEdit) zuzenean erabil daiteke.
