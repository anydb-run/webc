# Bàr-nàbhaidh mullach-fhlaotach follaiseach

Slat-nàbhaidh follaiseach gun fhrèam le slotaichean air an dà thaobh, a' toirt taic do fhalach fèin-ghluasadach nuair a bhios an còmhdaich-sgrolaidh a' sgroladh sìos, agus a' nochdadh nuair a bhios e a' sgroladh suas.

## Eisimpleir cleachdaidh

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Paramadairean is luachan-tilleadh

- `dom`：nòd-aoigheachd airson a mhùnachd
- `scroll_view`：còmhdaich èisteachd-sgrolaidh roghnach; ma thèid a thoirt seachad, cuiridh e air bhog falach-sgolaidh-sìos is sealladh-sgolaidh-suas
- Tilleadh `[left, right, unmount]`：còmhdaichean nan slotaichean clì is deas agus gnìomh glanaidh-dhì-mhungaidh
