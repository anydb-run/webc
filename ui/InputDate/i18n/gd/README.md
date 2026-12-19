# Faodaidh tu ceann-latha, mìos agus bliadhna a chur a-steach le làimh no a thaghadh bhon chalendair

Tagh an ìre mionaideachd a rèir feumalachd. Cleachd `InputDate` airson ceann-latha na turais, `InputMonth` airson mìos an t-suidseachaidh, agus `InputYear` airson bliadhna a' chur-chrìochnachaidh. Cha tèid làithean no mìosan meallta a chur ris gus mìosan is bliadhnaichean a choileanadh.

```js
const departure = InputDate(form)
departure.init('Ceann-latha na turais')
```

## Iomradh agus taghadh

- Cuir a-steach `20280229`, `2028/2/29` no `2028-2-29`. Às dèidh Enter a bhrùthadh no an raon-iomraidh fhàgail, nochdaidh e uile mar `2028-02-29`. Ma tha an ceann-latha mì-ìosal, cumaidh e air an t-seann luach agus nochdaidh e rabhadh; brùth Esc gus an luach èifeachdach mu dheireadh ath-stàladh.
- Brùth air a' chalendair air an taobh dheis no brùth ↓ san raon-iomraidh gus a leudachadh. Brùth air a' bhliadhna no am mìos aig a' mhullach gus leum gu taghadh, agus cleachd na putanan clì is deas gus duilleagan a sguabadh. Tòisichidh gach seachdain air Diluain.
- Gluais eadar ceallan ceann-latha le putanan stiùiridh, sguab duilleagan le Page Up agus Page Down, agus tagh le Enter no Spàs. Brùth Esc gus a dhùnadh; cha tèid an luach a chaidh a thaghadh atharrachadh rè brabhsair.
- Aig a' bhonn, faodaidh tu a ghlanadh, no tagh an-diugh, am mìos seo no am bliadhna seo a rèir ceann-latha ionadail an inneil.

## Mionaideachd agus luachan tilleadh

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mìos an t-suidseachaidh')
bill.setVal('2026-06')
graduation.init('Bliadhna a' chur-chrìochnachaidh')
graduation.setVal('2024')
```

- Tha an aon mhodul a' toirt a-mach `InputDate` mar àbhaist, agus `InputMonth` is `InputYear` le ainmean sònraichte. Gabhaidh na trì puingean-inntrigidh uile an t-àite-glèidhidh airson coimeasg agus `onChange(value)` roghnach.
- Tha na luachan, ann an òrdugh, `YYYY-MM-DD`, `YYYY-MM` agus `YYYY`; tha raon nam bliadhnaichean bho 0001 gu 9999. Nuair a thèid a ghlanadh, bidh e `''`. Cha tèid fios a chur ach nuair a dh'atharraicheas an luach èifeachdach a chuir an neach-cleachdaidh a-steach.
- Ùraichidh `init(label)` an leubail fhuasglaidh. Faodar a ghairm a-rithist nuair a thèid cànan atharrachadh, agus cumaidh e suidheachadh an iomraidh, an taghaidh agus a' bhrabhsair.
- Sgrìobhaidh agus rèitichidh `setVal(text, notify = false)` an luach. Ma thèid a dhèanamh gu soirbheachail, tilleadh `true`; mura h-eil e èifeachdach, tilleadh `false` agus cumaidh e an seann luach. Ma chuirear `true` a-steach, cuiridh e fios nuair a dh'atharraicheas an luach.
- Tilleadh `getVal()` an luach èifeachdach mu dheireadh a chaidh a chur a-steach. Is e `input` an raon-iomraidh tùsail, agus tha e a' toirt taic do `name`, `required` is `disabled` a shuidheachadh. Gus an t-seann teacsa a chaidh a chur a-steach nach deach a chur a-steach fhathast a leughadh, cleachd `input.value`.
- Dùnaidh `unmount()` am calendar, agus toir e air falbh na nòdan is na fiosraichean.
