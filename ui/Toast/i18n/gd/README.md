# Bàr-fiosrachaidh aotrom stacach (taiceil stàit choitcheannail is mearachd)

Taisbean barraichean-fios ann an cruach san oigheadh deas na sgríne, a dh'fhaodar dùnadh le làimh no a dh'fhalbhas gu fèin-obrachail.

## Prìomh phuingean ceangail

Airson aon loidhne theacsa, cleachd `toast(msg)` no `toastErr(msg)`. Ma tha agad ri gnìomh a chur taobh a-staigh, cleachd `toastRender(render)`; faodaidh `render(body, close)` gnìomh glanaidh a thilleadh. Airson fiosrachadh leantainneach, cuir an ùine-earrann gu 0 agus sàbhail an gnìomh dùnaidh a thèid a thilleadh, gus a ghairm aig deireadh a’ ghnìomha.

## Eisimpleir cleachdaidh

```js
toast('Chaidh modhan a shàbhaladh', 3)
toastRender((body, close) => {
  body.textContent = 'susbaint còraichte'
  close()
})
toastErr('Dh'fhàillig an iarrtas lìonra')
```

## Paramadairean is easportadh

- `toast(msg, timeout_s = 5, dom = null)`：seallaidh e bar fiosrachaidh theacsa pur agus air tilleadh gnìomh `close()` air do dhùnadh，chan dùin e gu fèin-ghluasadach nuair a tha `timeout_s = 0`
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` susbaint shònraichte agus tilleadh gnìomh glanaidh
- `toastErr(msg, timeout_s = 5, dom = null)`：a' roinn cùl-taca cumanta, a sealltainn bann fios dearg stoidhle mearachd
- Tha an easportadh àbhaisteach co-ionann ri `toast`
