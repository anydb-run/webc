# Mag-edit at i-save sa orihinal na linya

Sa kaliwa, ipinapakita ang pangalan ng field at ang kasalukuyang value; kung walang value, pangalan ng field lang ang ipapakita. I-click ang lapis para i-expand ang form, pindutin ang Enter para i-save o Esc para kanselahin. Ang validation ng field ay hahawakan ng [Input](https://webc.site/zh/ui/Input). Kung tanggihan ang submission o magkaroon ng error sa request, magpapakita ng prompt sa itaas ng mga action button, at itititig ang draft para muling subukan.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Lungsod')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Kasalukuyang lungsod', 'Pakilagay ang pangalan ng lungsod')
```

- Tinatanggap ng `EditRow(dom, value, editor, onSaved?, render?)` ang kasalukuyang string at editor. Sa default, ipinapakita ito bilang text; maaari ring gamitin ang `render(dom, value)` para ipakita ang avatar at iba pang nilalaman, at nagbabalik ng opsyonal na cleanup function.
- Nagbabalik ang `editor(form, value)` ng `[unang input box, submit, unmount]`. Kapag nag-submit, tatawagin ang `submit()`; kung matagumpay, magbabalik ng bagong display string, kung tanggihan ay `null`, kung may exception ay direktang ipapalabas ito. Sinusuportahan ang asynchronous na submission, at itititig ang input kung mabigo.
- Nag-a-update ang `init(title, invalid?, action?)` sa pangalan ng field, mensahe ng pagtanggi, at icon prompt, habang itititig ang kasalukuyang nilalaman na tinutukod. Maaari ring tawagin ng external button ang `start(button)` para simulan ang pag-edit.
- Pagkatapos ng matagumpay, tatawagin ang `onSaved(value)`. Tawagin ang `unmount()` para i-clear ang form at display content; kahit na na-submit na ang save, ipapaalam pa rin ito sa caller.

## Mag-isa ang gamit ng display row at form

- Nagbabalik ang `editLine(dom, onEdit, pos?)` ng display row. Tawagin ang `init(title, value, action)` para i-update ang copy. Ang `leading` sa kaliwa ay maaaring mag-mount ng avatar, at ipinapakita ng `current` ang kasalukuyang value. Ginagamit ng lapis ang [Pop](https://webc.site/zh/ui/Pop) para ipakita ang action prompt, na nasa kaliwa bilang default. Kapag i-click ang lapis, tatawagin ang `onEdit`; kapag umalis sa page, tatawagin ang `unmount()`.
- Nagmo-mount ang `editForm(dom, editor, value, onSaved, onCancel)` ng form sa loob ng tinukoy na container, at nagbabalik ng `[init, unmount]`. Tawagin ang `init(invalid)` para itakda ang mensahe ng pagtanggi. Maaaring tumanggap ang editor ng ikatlong parameter na save button, at itatakda ang `disabled` bago maging handa ang content.
- Kung isang maikling linya lang ng text ang babaguhin, maaaring direktang gamitin ang [InlineEdit](https://webc.site/zh/ui/InlineEdit).
