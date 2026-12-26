# Cearnóg iontrála uimhreacha fóin inar féidir uimhreacha toglaithe tíortha nó réigiún a chuardach

Úsáid [SelectSearch](https://webc.site/zh/ui/SelectSearch) chun scagadh de réir uimhreach toglaithe, ainm an réigiúin sa teanga reatha, ainm Béarla nó cód dhá charachtar an réigiúin. Roghnaigh le builleoga uachtara agus íochtara, deimhneigh le Enter, cealaigh le Esc. Is féidir uimhir iomlán le comhartha plús a ghreamú isteach in réimse na huimhreacha fóin freisin.

```js
const phone = InputPhone(form)
phone.init('uimhir fóin')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('uimhir fóin', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Is é an tríú paraiméadar de `InputPhone(dom, value = '', selected = '')` a shonraíonn an réigiún agus an uimhir toglaithe. Is féidir uimhir áitiúil nó uimhir iomlán a thosaíonn le + a chur isteach mar luach tosaigh; roinntear an uimhir iomlán de réir na huimhreach toglaithe is faide.
- Nuashonraíonn `init(label, hint?)` an leabel agus an leideadh a bhaineann le huimhir na fóin in áit. Nuair a athraítear teanga an chomhéadair, nuashonraítear ainm an réigiúin le `Intl.DisplayNames` an bhrabhsálaí.
- Is é `input` an réimse iontrála don uimhir áitiúil. Spreagtar eachtra `input` an réimse sin nuair a athraítear an uimhir toglaithe freisin.
- Thugann `number()` ar ais sreang uimhreacha le comhartha plús agus uimhir toglaithe. Baintear spásanna, lúibhéilí agus híoslínte, agus coinnítear na n-ollan tosaigh. Má tá an uimhir toglaithe neamhbhailí, má tá an uimhir áitiúil folamh, má tá carachtair nach huimhreacha iontu, nó má sháraíonn an t-iomlán 15 digit, tugtar sreang fholamh ar ais. Is é an t-éinneáil ghnóta a chríochtair rialacha uimhreacha gach réigiúin.
- Thugann `selection()` ar ais aithint roghais atá comhdhéanta de chód an réigiúin agus den uimhir toglaithe, mar shampla `CA+1`. Má thugtar an luach seo ar ais nuair a athshuiteáiltear an comhpháirt, is féidir idirdhealú a dhéanamh idir réigiúin a roinneann an uimhir toglaithe chéanna.
- Thugann `preference()` ar ais aithint an réigiúin a roghnaíodh; nuair a thugtar an réigiún go huathoibríoch, tugtar sreang fholamh ar ais. Má thugtar an luach seo ar ais nuair a athshuiteáiltear an comhpháirt, is féidir an t-iompar meaitseála uathoibrígh a choinneáil.
- Dúnann `unmount()` an roghchlár anuas, baintear an nascadh stórála, agus scriostar na nóid, na héisteoirí agus na síntiúis teanga.

## Uimhir toglaithe réamhshocraithe agus cuimhne áitiúil

Mura sonraítear uimhir tosaigh ná réigiún, léitear an taifead leis an ainm céanna ar dtús. Mura bhfuil taifead ann, úsáidtear `LANG` na teanga reatha ó [$i18n](https://webc.site/zh/ui/$i18n) chun an réigiún is coitianta a thuar trí [country](https://webc.site/zh/ui/country). Mar shampla, roghnaítear +86 do `zh`, +886 do `zh-TW`, agus +81 do `ja`. Mura bhfuil an réigiún sa liosta SMS, úsáidtear +86. Ní leanann ach réimsí iontrála folama nach ndearnadh a eagarthóireacht an t-uimhir toglaithe réamhshocraithe agus athraítear an teanga.

De réir réamhshocraithe, ní léitear ná ní scríobhtar stóráil áitiúil. Tar éis `setName('checkout')` a ghairm, is é `checkout` an `name` an réimse iontrála; trí [storeBind](https://webc.site/zh/ui/storeBind), stóráiltear an réigiún, an uimhir toglaithe agus an uimhir áitiúil is déanaí in `webc:phone:checkout`. Comhthráthaítear samhlacha leis an ainm céanna sa leathanach céanna agus i ngluaisíní den bhunfhoinse chéanna. Ba cheart ainmneacha éagsúla a úsáid do réimsí neamhspleácha amhail an t-aghaidhreón agus teagmhálaithe.

Coinnítear an uimhir toglaithe nuair a ghlanfar an uimhir. Stopann an comhthráthú nuair a ghairmtear `setName('')`, agus coinnítear an luach reatha agus na taifid atá ann cheana. Tá na huimhreacha stóráilte i dtéacs simplí sa bhrabhsálaí; ba cheart a bheith cúramach le seo a chumasú ar ghléasanna comhroinnte.

## Foinse na n-uimhreacha toglaithe

Chomhladaítear na huimhreacha toglaithe bunaithe ar [uimhreacha teileafóin idirnáisiúnta Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), agus cuireadh [uimhir toglaithe +599 na Caraibe Ísle](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) leis de réir [liosta ceann scríbe SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Tá an liosta stóráilte go háitiúil; braitheann an raon seolta fíor ar staid bhfeidhmiúlachta an tseirbhís SMS.
