# Barra beag fógraíochta carntha (tacaíonn le gnáthstaid agus staid earráide)

Ar an gcúinne uachtarach ar dheis den scáileán, taispeáin barráin eiscrithe sraitheacha, ar féidir iad a dhúnadh go láimhéalach nó a imíonn go huathoibríoch.

## Príomhphointí nasc

Úsáid `toast(msg)` nó `toastErr(msg)` le haghaidh aon líne téacs amháin. Má tá gá le hoibríocht ionsuite, úsáid `toastRender(render)`; is féidir le `render(body, close)` feidhm glantacháin a thabhairt ar ais. Chun fógra leanúnach a thaispeáint, socraigh an fad ama go 0, sábháil an fheidhm dhúnadh a thugtar ar ais, agus glaoigh uirthi nuair a bheidh an tasc críochnaithe.

## Sampla úsáide

```js
toast('Athruithe sábháilte', 3)
toastRender((body, close) => {
  body.textContent = 'ábhar saincheaptha'
  close()
})
toastErr('The network request failed')
```

## Paraiméadair agus aschur

- `toast(msg, timeout_s = 5, dom = null)`：taispeánann barra fógra téacs glan agus filleann an fheidhm `close()` le hé a dhúnadh, ní dhúnfar go huathoibríoch é nuair atá `timeout_s = 0`
- `toastRender(render, timeout_s = 5, dom = null)`：saincheapann `render(body, close)` an t-ábhar agus filleann sé ar an bhfeidhm glantacháin
- `toastErr(msg, timeout_s = 5, dom = null)`：úsáideann sé an chomhghníomhú bunleibhéil chomhchoiteann, agus taispeánann sé barra fógra téacs le stíl earráide dearg
- an t-asmhallartóir réamhshocraithe mar an gcéanna le `toast`
