# Bogsa-in-chur àireamh-fhonain a ghabhas còdan roinne dùthchannan no roinnean a lorg

Cleachd [SelectSearch](https://webc.site/zh/ui/SelectSearch) gus dealachadh a rèir còd roinne, ainm na roinne san chànan làithreach, ainm Beurla no còd dùthcha dà-charactar. Tagh le iuchraichean suas is sìos, dearbhaich le Enter, agus sguath le Esc. Faodaidh tu cuideachd àireamh iomlan le comharra + a ghleusgadh a-steach ann am bogsa an àireimh-fhonain.

```js
const phone = InputPhone(form)
phone.init('Àireamh-fhòn')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Àireamh-fhòn', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Tha an treas paramadair aig `InputPhone(dom, value = '', selected = '')` a' sònrachadh na roinne agus a' chòd roinne. Faodar àireamh ionadail no àireamh iomlan a thòisicheas le + a chur a-steach mar an luach tùsail; thèid àireamh iomlan a sgaoileadh a rèir a' chòd roinne as fhaide.
- Tha `init(label, hint?)` a' ùrachadh leabail is rabhadh an àireimh-fhonain san àite. Nuair a thèid cànan an eadar-aghaidh atharrachadh, thèid ainmean nan roinnean ùrachadh le `Intl.DisplayNames` a' bhrabhsaair.
- Is e bogsa-in-chur an àireimh ionadail a tha ann an `input`. Nuair a thèid an còd roinne atharrachadh, thèid tachartas `input` a' bhogsa-in-chur seo a bhrosnachadh cuideachd.
- Tha `number()` a' tilleadh sreath-chomharran an àireimh le comharra + agus còd roinne, gun spàs, gun bhrèid no ceanglaichean, ach le neoni toiseach air fhàgail. Ma tha an còd roinne neo-dhligheach, ma tha an àireamh ionadail fhalamh, ma tha caractaran nach e àireamhan ann, no ma tha còrr is 15 digit ann gu h-iomlan, thèid sreath fhalamh a thilleadh. Is e an neach-gnìomhachais a nì dearbhadh air riaghailtean àireamhan gach sgìre.
- Tha `selection()` a' tilleadh comharra-roghainn a tha air a dhèanamh suas de chòd na roinne agus a' chòd roinne, mar eisimpleir `CA+1`. Ma thèid an luach seo a chur air ais nuair a thèid an eileamaid ath-ghrèadhadh, faodar eadar-dhealachadh a dhèanamh eadar roinnean a bhios a' co-roinn an aon chòd roinne.
- Tha `preference()` a' tilleadh comharra na roinne a chaidh a thaghadh; nuair a thèid a mheasadh gu fèin-ghluasadach, thèid sreath fhalamh a thilleadh. Ma thèid an luach seo a chur air ais nuair a thèid an eileamaid ath-ghrèadhadh, faodar giùlan a' mhaitse fèin-ghluasaid a chumail.
- Tha `unmount()` a' dùnadh a' bhogsa-tuiteam, a' fuasgladh ceangal an stòrais, agus a' toirt air falbh na nòdan, na luchd-lasbhaidh agus fo-sgrìobhaidhean a' chànain.

## Còd roinne bunaiteach agus cuimhne ionadail

Mura tèid àireamh tùsail no roinn a shònrachadh, thèid clàr leis an aon ainm a leughadh an toiseach. Mura h-eil clàr ann, thèid `LANG` a' chàinil làithrich aig [$i18n](https://webc.site/zh/ui/$i18n) a chleachdadh gus an roinn as cumanta a mheasadh tro [country](https://webc.site/zh/ui/country). Mar eisimpleir, thèid +86 a thaghadh airson `zh`, +886 airson `zh-TW`, agus +81 airson `ja`. Ma chan eil an roinn ann an liosta nan teacsaichean, thèid +86 a chleachdadh. Chan eil ach bogsa-in-chur fhalamh nach deach a dheasachadh a' leantainn an atharrachaidh cànan gus an còd roinne bunaiteach atharrachadh.

Cha tèil an stòr ionadail a leughadh no a sgrìobhadh mar bhunaiteach. Às dèidh `setName('checkout')` a ghairm, bidh `name` a' bhogsa-in-chur na `checkout`, agus thèid an roinn, an còd roinne agus an àireamh ionadail a chaidh a chur a-steach mu dheireadh a chlàradh aig `webc:phone:checkout` tro [storeBind](https://webc.site/zh/ui/storeBind). Bidh eisimpleirean leis an aon ainm ag aon-ghluasad air an aon duilleag agus eadar tabaichean den aon thùs. Bu chòir ainmean eadar-dhealaichte a chleachdadh airson raointean neo-eisimeileach leithid fiosrachadh lìbhrigidh agus conaltraidhean.

Ma thèid an àireamh a ghlanadh, cumaidh an còd roinne air. Ma thèid `setName('')` a ghairm, thèid an co-ghluasad a chur dheth, ach thèid an luach làithreach agus na clàran a bha ann mar-thà a chumail. Tha an àireamh air a stòradh mar theacsa sìmplidh sa bhrabhsair; bu chòir a bhith faiceallach nuair a ghnìomhaichear an gnìomh seo air inneal co-roinnte.

## Stòr nan còdan roinne

Chaidh na còdan roinne a chruinneachadh stèidhichte air [Còdan fòn eadar-nàiseanta Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes), agus chaidh [còd roinne na Caraibeach Naodha +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) a chur ris a rèir [Liosta chinn-uidhe teacsaichean](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). Tha an liosta air a stòradh gu h-ionadail; tha an raon lìbhrigidh fhìor an urra ri staid a' sheirbheis theacsaichean.
