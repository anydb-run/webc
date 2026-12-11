# Bàr-fiosrachaidh aotrom stacach (taiceil stàit choitcheannail is mearachd)

Taisbean barraichean-fios ann an cruach san oigheadh deas na sgríne, a dh'fhaodar dùnadh le làimh no a dh'fhalbhas gu fèin-obrachail.

## Eisimpleir cleachdaidh

```js
toast('Chaidh modhan a shàbhaladh', 3)
toastErr('Dh'fhàillig an iarrtas lìonra')
```

## Paramadairean is easportadh

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: Seall am bàr-fiosrachaidh is toraidh gnìomh `close()` airson a chur dheth; nuair a tha `timeout_s = 0`, cha bhris e gu fèin-ghluasadach
- `toastErr(msg_or_render, timeout_s = 5, dom)`: Seall am bàr-fiosrachaidh stoidhle mhearachd dearg
- Tha an easportadh àbhaisteach co-ionann ri `toast`
