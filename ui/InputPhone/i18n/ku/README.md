# Qutiya têketina hejmarê ya mobîlê ya lêgerîna koda herêmê ya welat an herêmê

Bi [SelectSearch](https://webc.site/zh/ui/SelectSearch) re bi koda herêmê, navê herêmê bi zimanê heyî, navê bi îngilîzî an koda herêmê ya du-harfî parzûn bike. Bi tîpên jor û jêr hilbijêre, bi Enter piştrast bike, bi Esc betal bike. Herwiha dikarî li qutiya hejmarê ya mobîlê hejmareke temam bi nîşana + veqetînî.

```js
const phone = InputPhone(form)
phone.init('Hejmarê mobîlê')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Hejmarê mobîlê', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Parametreya sêyem a `InputPhone(dom, value = '', selected = '')` herêm û koda herêmê diyar dike. Ji bo nirxa destpêkê dikarî hejmareke herêmî an hejmareke temam ku bi + dest pê dike binivîsî; hejmareke temam li gorî koda herêmê ya herî dirêj tê parçekirin.
- `init(label, hint?)` nîşan û îşareta qutiya hejmarê ya mobîlê li cihê xwe nû dike. Dema zimanê navgînê tê guhertin, navê herêmê bi `Intl.DisplayNames` a gerokê tê nûkirin.
- `input` qutiya têketinê ya hejmareke herêmî ye. Dema koda herêmê tê guhertin, bûyera `input` a vê qutiya têketinê jî tê xebitandin.
- `number()` rêzika hejmarê bi nîşana + û koda herêmê vedigere; valahî, kevan û xetên veqetîner jê tên rakirin, lê sifirên pêşîn tên parastin. Heke koda herêmê nebaş be, hejmareke herêmî vala be, karakterên nehejmarî hebin an hejmar bi giştî ji 15 hîjeyan zêdetir be, rêzikeke vala vedigere. Rêzikên hejmarên herêmî ji aliyê aliyê karûbarê ve tên kontrolkirin.
- `selection()` nîşaneya vebijarkê ya ji koda herêmê û koda herêmê pêk tê vedigere, wekî `CA+1`. Dema ji nû ve tê girêdan, heke ev nirx were şandin, dikare herêmên ku koda herêmê ya hevpar hene ji hev cuda bike.
- `preference()` nîşana herêma hilbijartî vedigere; dema bi awayekî xweber tê texmîn kirin, rêzikeke vala vedigere. Dema ji nû ve tê girêdan, heke ev nirx were şandin, dikare tevgera hevahengkirina xweber biparêze.
- `unmount()` pêlêdana jêrîn digire, girêdana depokirinê betal dike û girêdan, guhdarî û abonebûna zimanê radike.

## Koda herêmê ya bingehîn û bîra herêmî

Heke hejmar û herêma destpêkê neyên diyarkirin, pêşî tomarên bi heman navî tên xwendin. Heke tomar tune be, `LANG` a zimanê heyî yê [$i18n](https://webc.site/zh/ui/$i18n) tê bikaranîn û bi [country](https://webc.site/zh/ui/country) herêma pir tê bikaranîn tê texmîn kirin. Mînakî, ji bo `zh` koda +86, ji bo `zh-TW` koda +886 û ji bo `ja` koda +81 tê hilbijartin. Heke herêm di lîsteya peyaman de nebe, koda +86 tê bikaranîn. Tenê qutiya têketinê ya vala û nehatî sererastkirin koda herêmê ya bingehîn bi guherandina ziman re diguhezîne.

Di rewşa bingehîn de depokirina herêmî nayê xwendin an nivîsandin. Piştî ku `setName('checkout')` tê gazîkirin, `name` a qutiya têketinê dibe `checkout` û bi [storeBind](https://webc.site/zh/ui/storeBind) herêm, koda herêmê û hejmareke herêmî ya herî dawî di `webc:phone:checkout` de tên tomar kirin. Nimûneyên bi heman navî di heman rûpelê û di pelên bi heman çavkaniyê de tên hevahengkirin. Qutiyên serbixwe yên wekî wergir û têkiliyê divê navên cuda bi kar bînin.

Paqijkirina hejmarê koda herêmê diparêze. Gazîkirina `setName('')` hevahengkirinê rawestîne û nirxa heyî û tomarên heyî diparêze. Hejmar bi nivîsa sade di gerokê de tê hilanîn; li ser amûrên hevpar divê ev taybetmendî bi baldarî were çalak kirin.

## Çavkaniya kodên herêmî

Kodên herêmî li gorî [Kodên Telefonê yên Navneteweyî yên Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) hatine berhevkirin û bi [Lîsteya Destpêşxeriyên Peyaman](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) re [koda herêmî ya Karîbên Hollandayê +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) jî lê hatine zêdekirin. Lîste li herêmî tê hilanîn; sînorê rastîn ê şandina peyaman li gorî rewşa çalakbûna xizmeta peyamanê ye.
