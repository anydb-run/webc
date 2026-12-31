# Pag-edit sa-loc ng isang linya ng teksto

Angkop para sa maikling teksto tulad ng username at nickname. I-click ang lapis o i-double-click ang kasalukuyang value; palalunan ng input box ang display row at mapipili ang orihinal na teksto. Pindutin ang Enter o i-click ang checkmark para i-save; pindutin ang Esc o i-click ang X para kanselahin. Mananatili ang draft kapag inalis ang focus.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Username', 'Ginamit na ang username na ito')
```

- Ang `rename(value)` ay tumatanggap ng teksto na walang espasyo sa unahan at hulihan. Magbabalik ito ng `1` kung matagumpay ang pag-save, `0` kung tinanggihan, at direktang mag-throw ng error kung may network issue. Sinusuportahan ang asynchronous na return.
- Hindi maaaring isumite ang walang-laman na nilalaman. Kung walang pagbabago, agad itong isasara. Kung mabigo ang pag-save, mananatili ang input at maaaring subukan muli pagkatapos baguhin. Tatawagin lamang ang opsyonal na `onSaved(value)` kapag aktwal na matagumpay ang pagbabago.
- Ang huling parameter ay ang `autocomplete` ng native input, na default na `off`.
- Ina-update ng `init(title, invalid?)` ang label at rejection message. Maaaring tawagin muli kapag nagpapalit ng wika, habang nananatiling hindi nagbabago ang kasalukuyang input.
- Maaaring tawagin ng external button ang `start()` para simulan ang pag-edit. Tawagin ang `unmount()` kapag aalis na sa page.

Kapag sabay-sabay na isusumite ang maraming input, maaaring gamitin ang `editForm` ng [EditRow](https://webc.site/zh/ui/EditRow) para i-mount ang form sa hiwalay na page.
