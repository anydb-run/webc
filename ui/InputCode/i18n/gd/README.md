# Inntrigidh còd dhearbhaidh agus cunntadh sìos air ath-sgaoileadh

Rach an sàs `webc add InputCode`. Cruthaicheas co-phàirt dà bhoix-inntrigidh (cunntas agus còd dhearbhaidh) agus rèitichidh e dà loidhne theacsa aig an aon àm.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Post-d', 'Còd dhearbhaidh', 'Cuir a-steach an còd dhearbhaidh bhon phost-d')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` cleachdas post-d mar roghainn bhunaiteach; feumar an cunntas a lìonadh. Ma tha an fhoirm neo-dhligheach, nochdaidh beachd fon chunntas agus cuiridh e stad air an t-sgaoileadh. Airson foirm teacsa-gu-fòn, cuir a-steach `'tel'` an uair sin gairm `init('Àireamh fòn', 'Còd dhearbhaidh', 'Cuir a-steach an còd dhearbhaidh bhon theacsa-gu-fòn')`.
- `init(account_label, code_label, hint?)` ùraicheas na dà leubail agus am beachd-mhìneachaidh aig a' chòd dhearbhaidh san àite. Ma fhàgaidh tu am beachd-mhìneachaidh a mach, thèid an tè a bha ann a ghlanadh. Nuair a thèid cànan atharrachadh, cumaidh e air na luachan a chaidh a chur a-steach, an fòcas agus an cunntadh sìos.
- `sendCode(account, signal)` gabhaidh e sreath post-d no àireamh fòn (le spàs aig an toiseach agus aig an deireadh air a thoirt air falbh) còmhla ri `AbortSignal`. Faodaidh e àireamh nan diogan feitheamh a thilleadh sa bhad, no `Promise<number>` a thilleadh. Ann an taisbeanadh, thilleas e `60` mar roghainn bhunaiteach, a' ciallachadh gum bi ath-sgaoileadh ceadaichte an dèidh 60 diog. Ann an ceangal oifigeil, cleachd an àireamh diogan a thilleas an frithealaiche.
- Cha tèid cunntadh sìos a thòiseachadh ach le àireamh dheimhinneach. Ma thilleas e `0`, cha deach e a chur; nuair a thèil mearachd a bhith air a tilgeil, nochdaidh am putan beachd airson feuchainn a-rithist. Fhad 's a tha e a' cur, nochdaidh an adhbhar [Load](https://webc.site/zh/ui/Load) air a' phutain; às dèidh sgaoileadh soirbheachail, nochdaidh "Chaidh a chur" agus [cunntadh sìos cearcallach](https://webc.site/zh/ui/Countdown). Le an luchag a' laighe thar, bruthadh bog no fòcas meur-chlàra, chì thu beachd ath-sgaoilidh. Chan fhaodar a chur a-rithist fhad 's a tha e ga chur no a' cunntadh sìos. Nuair a thèid am co-phàirt a thoirt air falbh, cuiridh e stad air an iarrtas-sgaoilidh.
- Às dèidh sgaoileadh soirbheachail, cuiridh e fòcas air a' bhoix-inntrigidh còd dhearbhaidh. Tha `code.value` na shreath a chumas na neoni aig an toiseach. Nuair a thèid cunntas atharrachadh no às dèidh sgaoileadh soirbheachail, thèid an seann chòd dhearbhaidh agus am beachd-mhearachd aonaichte a ghlanadh. Nuair a thilleas tu chun a' chunntais tùsail, thèid an ùine air fhàgail ath-nuadhachadh.
- `unmount()` toiridh e an dà loidhne air falbh, cuiridh e stad air an iarrtas agus glanaidh e an còd dhearbhaidh, an t-ùineadair agus na cluasan.

## Bogsa-inntrigidh cunntais aig a bheil am foirm mar-thà

Anns an eisimpleir, is e `init` a chaidh a sgaoileadh bhon cho-phàirt seo a th' ann an `initSender`.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Còd dhearbhaidh', 'Cuir a-steach an còd dhearbhaidh bhon phost-d')
```

`account` is e bogsa-inntrigidh tùsail a th' ann a bha ann mu thràth, air a stiùireadh leis an fhoirm. Ma chleachdas tu an aon `mount` a-rithist, faodar an cunntadh sìos a chumail eadar foirmean. Chruthaichidh loga-masg theacsa-gu-fòn, clàradh a-steach agus ath-nuadhachadh facal-faire gach neach-sgaoilidh fhèin, le cunntadh sìos neo-eisimeileach.

Nuair a chuireas tu [InputPhone](https://webc.site/zh/ui/InputPhone) còmhla, cleachd `mount(form, phone.input, phone.number)`. Is e an treas paramadair roghnach an gnìomh a leughas sreath an cunntais; bidh sgaoileadh, sgrùdadh atharrachaidh cunntais agus an cunntadh sìos uile a' cleachdadh na h-àireimh làn a thilleas e.
