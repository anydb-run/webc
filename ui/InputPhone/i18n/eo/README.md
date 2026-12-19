# Eniga kampo por telefonnumeroj, serĉebla laŭ landaj aŭ regionaj antaŭnumeroj

Uzu [SelectSearch](https://webc.site/zh/ui/SelectSearch) por filtrado laŭ antaŭnumero, regionnomo en la nuna lingvo, angla nomo aŭ du-litera regionkodo. Elektu per la supraj kaj malsupraj sagoj, konfirmu per Enirklavo, nuligu per Esc. Oni ankaŭ povas glui kompletan numeron kun plussigno en la kampon por telefonnumero.

```js
const phone = InputPhone(form)
phone.init('telefonnumero')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('telefonnumero', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- La tria parametro de `InputPhone(dom, value = '', selected = '')` specifas la regionon kaj antaŭnumeron. La komenca valoro povas esti loka numero aŭ kompleta numero komenciĝanta per +; kompleta numero estas dividata laŭ la plej longa antaŭnumero.
- `init(label, hint?)` ĝisdatigas surloke la etikedon kaj indikon de la telefonnumero. Kiam la interfacla lingvo ŝanĝiĝas, la regionnomo estas ĝisdatigata per la `Intl.DisplayNames` de la retumilo.
- `input` estas la eniga kampo por la loka numero. Ŝanĝo de antaŭnumero ankaŭ ekigas la eventon `input` de tiu kampo.
- `number()` redonas katenon de la numero kun plussigno kaj antaŭnumero, forigante spacojn, krampojn kaj strekojn, sed konservante komencajn nulojn. Se la antaŭnumero estas nevalida, la loka numero estas malplena, enhavas ne-cifrajn signojn aŭ entute havas pli ol 15 ciferojn, ĝi redonas malplenan katenon. La reguloj pri numeroj de diversaj regionoj estas kontrolataj de la komerca flanko.
- `selection()` redonas identigilon de elekto konsistantan el regionkodo kaj antaŭnumero, ekzemple `CA+1`. Se tiu valoro estas redonata ĉe remuntado, ĝi ebligas distingi regionojn kun komuna antaŭnumero.
- `preference()` redonas la identigilon de la elektita regiono; ĉe aŭtomata dedukto ĝi redonas malplenan katenon. Se tiu valoro estas redonata ĉe remuntado, ĝi povas konservi la aŭtomatan kongruigan konduton.
- `unmount()` fermas la falmenuon, nuligas la ligon al la konservilo kaj forigas la nodon, aŭskultantojn kaj la abonecon pri lingvoŝanĝoj.

## Defaŭlta antaŭnumero kaj loka memoro

Se komenca numero kaj regiono ne estas specifitaj, oni unue provis legi registron kun la sama nomo. Se tia registro ne ekzistas, oni uzas la nunan lingvon `LANG` de [$i18n](https://webc.site/zh/ui/$i18n) kaj deduktas la kutiman regionon per [country](https://webc.site/zh/ui/country). Ekzemple, `zh` elektas +86, `zh-TW` elektas +886, kaj `ja` elektas +81. Se la regiono ne troviĝas en la listo de SMS-destinoj, oni uzas +86. Nur malplena eniga kampo sen redaktoj sekvas la lingvan ŝanĝon por la defaŭlta antaŭnumero.

Defaŭlte oni nek legas nek skribas en la lokan konservilon. Post kiam `setName('checkout')` estas alvokita, la `name` de la eniga kampo fariĝas `checkout`, kaj per [storeBind](https://webc.site/zh/ui/storeBind) la laste enigitaj regiono, antaŭnumero kaj loka numero estas registritaj sub `webc:phone:checkout`. Ekzempleroj kun la sama nomo estas sinkronigitaj inter la sama paĝo kaj samdomajaj retumilaj folioj. Sendependaj kampoj kiel ricevanto kaj kontaktulo devas uzi malsamajn nomojn.

Forigo de la numero konservas la antaŭnumeron. Alvoko de `setName('')` ĉesas la sinkronigon, sed konservas la nunan valoron kaj ekzistantajn registrojn. La numero estas konservata en klara teksto en la retumilo, do oni devas singarde aktivigi ĉi tiun funkcion sur komune uzataj aparatoj.

## Fonto de antaŭnumeroj

La antaŭnumeroj estas ordigitaj laŭ la [internaciaj telefonkodoj de Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) kaj kompletigitaj per la [listo de SMS-destinoj](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland), inkluzive de la antaŭnumero +599 de la Nederlandaj Karibaj regionoj ([PDF](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26)). La listo estas konservata loke; la efektiva disponeblo por sendado dependas de la aktiva statuso de la SMS-servo.
