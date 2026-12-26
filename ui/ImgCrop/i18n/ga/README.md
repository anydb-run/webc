# Roghnaigh an limistéar gearrtha ar an íomhá bhunaidh

Cliceáil ar an mbeagán thuas; is féidir cumann cúig éagsúla den íomhá bhunaidh a thriail. Nuair a dhéantar sampla a athrú, filíonn an bhosca roghnach go lár na híomhá. Is féidir íomhá áitiúil a roghnú leis an deilbhín uaslódála thíos.

Lánann an íomhá bhunaidh leithead an limistéir ghearrtha de réir a cóimheasa. Má sháraíonn airde na híomhá 40% d'airde an fhuinneog féachana, is féidir scrollú chun í a fheiceáil; ar fón póca, is féidir sleamhnú suas nó síos ón taobh amuigh den bhosca roighneach. Fanann na cnaip seoimhne réamhamhairc agus uaslódála faoin limistéar ghearrtha i gcónaí.

Dragaigh an bhosca roighneach chun a shuíomh a choigeartú, no dragaigh aon chúinne no úsáid dhá mhéar chun a mhéid a athrú. Cliceáil lasmuigh den bhosca chun é a ghluaiseacht chuig an áit sin. Taispeántar réamhamharc beirte ciorclach thíos go beo; nuair a eascraítear í, coinnítear na ceithre chúinne cearnacha.

## Méid íosta an ghearrtha

Is é an ceathrú paraiméadar de `ImgCrop(dom, url, onReady?, min_size?)` fad íosta imeall an bhosca ghearrtha ar an íomhá bhunaidh, i bpicsil, agus caithfear slánuimhir dheimhneach a thabhairt. Is é 256 picsil an fad íosta mar rogha réamhshocraithe, bunaithe ar bheirt 128px a thaispeántar ar scáileán 2×. Úsáidtear an caighdeán céanna ar ghléasanna éagsúla, agus tagraíonn an luach a thugtar go díreach.

Más `ImgCrop(dom, url, undefined, 320)` mar shampla, ní mór don bhosca roighneach a bheith ar a laghad 320 × 320 picsil. Mura bhfuil aon imeall den íomhá bhunaidh 320 picsil ar a laghad, cuirfidh an comhéadan i gcás an úsáideora íomhá eile a roghnú. Chun a chinntiú nach méadaítear an íomhá bhunaidh nuair a eascraítear íomhá 512 × 512, tabhair `512`.

## Sábháil an íomhá

Tá an cnap sábhála suite sa fhoirm sheachtrach. Nuair a chliceálann an t-úsáideoir ar shábháil, baineann an glaochán an toradh gearrtha amach trí `file()`.

Nuair a dhírítear ar an íomhá bhunaidh, úsáid na cnaip chun an bhosca roighneach a ghluaiseacht; coinnigh Shift brúite chun é a choigeartú picsil ar phicsil. Úsáid an cnap plus chun an bhosca a mhéadú agus an cnap lúide chun é a laghdú.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- Is féidir le `url` a bheith ina sheoladh reatha an bheirte no ina sheoladh sealadach comhaid áitiúil. I gcás íomhánna tras-domhain, caithfidh an tseirbhís íomhá cead a thabhairt don leathanach reatha iad a léamh trí CORS. Cliceáil ar an deilbhín uaslódála ar dheis den réamhamharc chun íomhá JPG, PNG nó WebP eile a roghnú.
- Tá `onReady(ready)` roghnach. Nuair a thosaíonn an luchtú nó nuair a athraítear an íomhá, tabhair `false`. Agus an íomhá á dhíchódú, taispeántar [Load](https://webc.site/zh/ui/Load); ní thugtar `true` go dtí go mbeidh an méid ceart agus go mbeidh an réamhamharc tarraingthe.
- Taispeánann `stage` an íomhá bhunaidh agus an bhosca roighneach, agus ghlacann sé fócas an méarchláir. Taispeánann `canvas` réamhamharc an ghearrtha.
- Sheolann `file()` comhad PNG 512 × 512 go haisteach. Má tá an íomhá fós mí-réidh, seolann sé `null`. Níl an comhpháirt freagrach ach as an ngearradh; déanann an glaochán an t-uaslódáil.
- `unmount()` baineann an comhpháirt agus scaoileann sé na seoltaí sealadacha a cruthaíodh agus íomhánna á n-athrú. Is é an glaochán a scaoileann na seoltaí sealadacha a tugtar tar éis an bhaint.
