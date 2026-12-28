# Blwch mewnbwn rhif ffôn lle gellir chwilio am godau ardal gwledydd neu ranbarthau

Defnyddiwch [SelectSearch](https://webc.site/zh/ui/SelectSearch) i hidlo yn ôl cod ardal, enw'r ardal yn yr iaith gyfredol, enw Saesneg neu god ardal dau lythyren. Defnyddiwch y bysellau i fyny ac i lawr i ddewis, Enter i gadarnhau, ac Esc i ganslo. Gellir hefyd gludo rhif llawn sy'n dechrau â symbol + i'r blwch rhif ffôn.

```js
const phone = InputPhone(form)
phone.init('Rhif ffôn')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Rhif ffôn', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Mae'r trydydd paramedr o `InputPhone(dom, value = '', selected = '')` yn pennu'r ardal a'r cod ardal. Gellir rhoi rhif lleol neu rif llawn sy'n dechrau â + fel gwerth cychwynnol; rhoddir y rhif llawn yn ôl y cod ardal hiraf.
- Mae `init(label, hint?)` yn diweddaru label a chymorthiad y rhif ffôn yn y lle. Pan fydd iaith y rhyngwyneb yn newid, mae enw'r ardal yn cael ei ddiweddaru gan `Intl.DisplayNames` y porwr.
- Mae `input` yn blwch mewnbwn ar gyfer rhifau lleol. Pan fydd y cod ardal yn newid, mae digwyddiad `input` y blwch hwn hefyd yn cael ei ysgogi.
- Mae `number()` yn dychwelyd gwyneb testun sy'n cynnwys symbol + a'r cod ardal, gan dynnu bylchau, cromfachau a chysylltau ond gan gadw sero arweiniol. Os yw'r cod ardal yn annilys, os yw'r rhif lleol yn wag, os oes cymeriadau nad ydynt yn rifau ynddo, neu os yw cyfanswm y digidau'n fwy na 15, mae'n dychwelyd gwyneb testun wag. Mae rheolau rhifau pob ardal yn cael eu gwireddu gan y rhan weithredol.
- Mae `selection()` yn dychwelyd dynodwr dewis sy'n cynnwys cod yr ardal a'r cod ardal, er enghraifft `CA+1`. Pan fydd y cydran yn cael ei ailgysylltu, gellir pasio'r gwerth hwn yn ôl i wahaniaethu rhwng ardaloedd sy'n rhannu'r un cod ardal.
- Mae `preference()` yn dychwelyd dynodwr yr ardal a ddewiswyd; pan fydd yr ardal yn cael ei ddyfalu'n awtomatig, mae'n dychwelyd gwyneb testun wag. Pan fydd y cydran yn cael ei ailgysylltu, gellir pasio'r gwerth hwn yn ôl i gadw'r ymddygiad cyd-fynd awtomatig.
- Mae `unmount()` yn cau'r ddewislen islaw, yn datgysylltu'r bondio storio, ac yn tynnu'r nod, y gwrando a'r tanysgrifiad i newidiadau iaith.

## Cod ardal rhagosgl a chof lleol

Os nad yw rhif na chanran cychwynnol wedi'u nodi, caiff cofnod â'r un enw ei ddarllen yn flaenoriaethol. Os nad oes cofnod, defnyddir `LANG` yr iaith gyfredol o [$i18n](https://webc.site/zh/ui/$i18n) i ddyfalu'r ardal a ddefnyddir yn aml drwy [country](https://webc.site/zh/ui/country). Er enghraifft, dewisir +86 ar gyfer `zh`, +886 ar gyfer `zh-TW`, a +81 ar gyfer `ja`. Os nad yw'r ardal yn y rhestr negeseuon testun, defnyddir +86. Dim ond blwch mewnbwn wag heb ei olygu sy'n dilyn newid iaith i ddefnyddio'r cod ardal rhagosgl.

Ar y rhagosgl, ni chwedlennir na chadw storio lleol. Ar ôl galw `setName('checkout')`, mae `name` y blwch mewnbwn yn `checkout`, a thrwy [storeBind](https://webc.site/zh/ui/storeBind) mae'r ardal, y cod ardal a'r rhif lleol a fewnbwnwyd yn ddiweddaraf yn cael eu cofnodi yn `webc:phone:checkout`. Mae enghreifftiau â'r un enw yn cydamseru o fewn yr un tudalen a thabiau o'r un tarddiad. Dylai meysydd annibynnol fel derbynwyr a chysylltiadau ddefnyddio enwau gwahanol.

Pan fydd y rhif yn cael ei glirio, cadwir y cod ardal. Mae galw `setName('')` yn stopio'r cydamseru ac yn cadw'r gwerth cyfredol a'r cofnodion presennol. Cadwir y rhifau fel testun clir yn y porwr, felly dylid bod yn ofalus wrth ei alluogi ar ddyfeisiau a rennir.

## Ffynhonnell y codau ardal

Mae'r codau ardal wedi'u trefnu yn ôl [Codau Dialyddiaeth Rhyngwladol Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), ac mae [cod ardal +599 ar gyfer y Caribî Hollandaidd](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) wedi'i ychwanegu yn ôl [Rhestr Cyfeiriadau Negeseuon Testun](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Cadwir y rhestr yn lleol; mae'r ystod y gellir anfon yn gwirioneddol yn dibynnu ar statws actifadu'r gwasanaeth negeseuon testun.
