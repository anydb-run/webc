# Bogsa-inntrachaidh glainne leaghach le leubail snàmhach

Bogsa-inntrachaidh le leubail snàmhach air a choileanadh le CSS glan: nuair nach eil susbaint air a chur a-steach, tha an leubail meadhanach agus ag obair mar chomhairle àite; nuair a bhios fòcas air no susbaint ann mar-thà, lùghdaichidh e gu rèidh agus luitheas e suas gu leubail aig a' mhullach. A bharrachd air sin, tha e a' toirt a-mach gnìomh beag ceangail, gus an gabh an leubail agus an comhairle ùrachadh air an àite nuair a thèid cànan atharrachadh, gun susbaint an inntrachaidh no an fòcas a chall.

## Prìomh phuingean ceangail

Tha an cur-ris a' feumachd air a' choinnlear a-mhàin. Mar bhun-roghainn, cruthaichear bogsa teacsa falamh. Cuiridh `init(label, hint?)` a-steach an leubail snàmh agus an rabhadh fòcais aig an aon àm; stiùirichear luach an t-in-chuir, an staid riatanach agus an staid mhùchaidh gu dìreach leis a' bhogsa in-chuir thùsail. Gairm `unmount()` mus tèid am foirm a thoirt air falbh.

Faodar [InputPassword](https://webc.site/zh/ui/InputPassword) a chleachdadh airson facal-faire, agus [InputCode](https://webc.site/zh/ui/InputCode) airson còd dearbhaidh. Tilleas an dà chuid bogsa facal-faire agus bogsa còd dearbhaidh ceangailte ri cunntas a th' ann mar-thà `[input, init, unmount]`.

## Eisimpleir cleachdaidh

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Faodar an structar a leanas a sgrìobhadh gu dìreach ann an duilleag HTML statach gus na stoidhlichean CSS glan ath-chleachdadh:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Eadar-aghaidhean agus paramadairean

- `Input(dom, val = '', type = 'text', cls = '')`: cuiridh e `<label class="Input">` ris an `dom` agus tilleas e `[ipt, init, unmount]`
- `ipt`: Eileamaid `<input>` thùsail; faodar `.value` a leughadh no a sgrìobhadh gu dìreach, no `.disabled = true` a shuidheachadh
- `init(label, hint?)` ùraicheas an teacsa san àite fhèin, agus cumaidh e susbaint agus fòcas an t-in-chuir. Ma thèid am rabhadh a leigeil seachad, thèid an seann rabhadh a ghlanadh, ach cumaidh e an spàs a tha a dhìth airson gluasad staid CSS.
- `unmount()`: Dì-cheanglaicheas e an nód agus glanaidh e

## Mìneachadh air stoidhlichean stoidhle agus staid

- `.Input`: Bogsa-inntrachaidh glainne leaghach àbhaisteach, `52px` a dh'àirde, a tha a' toirt taic do shuidheachadh loighgeach RTL agus bolg fòcais nuair a bhios e a' snàmhachadh
- `.Input.Sm`: Dreach dlùth, `42px` a dh'àirde le oirneanan `10px`, freagarrach airson bàraichean-inneal agus loidhnichean foirme còmhla
- `.Input.Mono`: Atharraicheas e susbaint an inntrachaidh gu clò le farsaingeachd chunbhalach `--font-mono`, agus cumaidh e an leubail ann an clò gun sgrìoban àbhaisteach
- `.Input.Err`: Staid dearbhaidh mearachd; atharraicheas e an oir, am bolg fòcais, an cursair agus an leubail snàmhach gu dearg rabhaidh gu h-aonadach
- `input:disabled`: Taisbeanaidh e gu fèin-obrachail staid dhì-cheangailte le cùl-raon liath leth-shoilleir agus cursair dhì-cheangailte

## Bogsaichean in-chuir cothlamichte

- Cuiridh `.InputStack` earrannan foirme ann an sreath inghearach, a' toirt air rabhaidhean mearachd nochdadh dìreach an dèidh a' bhogsa in-chuir iomchaidh. Faodar an t-eadar-dhealbh atharrachadh le `--input-gap`.
- Cuiridh `.InputRow` am bogsa in-chuir ri taobh innealan leithid taghadair còd dùthcha agus putan còd dearbhaidh, agus gabhaidh am bogsa in-chuir an leud a tha air fhàgail.
- Thathar a' toirt a-steach `inputAction` mar bhun-roghainn bho `Input/action.js` gus a chleachdadh còmhla ri [Btn](https://webc.site/zh/ui/Btn). Tilleas `inputAction(dom, icon, value?, type?, cls?)` `{ input, init, row, button, unmount }`. Cuir ainm clas na h-ìomhaigh don phutain a-steach, agus an uair sin suidhich ainm cothromachd agus giùlan briogaidh don phutain. Cleachdas an suidse taisbeanaidh facal-faire agus an taghadair ceann-latha an aon structar.
- Nuair a chuirear `.InputGroup` ri sreath chothlamichte, thèid an rabhadh mearachd a chur fon t-sreath gu lèir. Cumaidh an taghadair còd dùthcha, am putan còd dearbhaidh agus an suidse taisbeanaidh facal-faire an àite fhèin.

## Rabhaidhean mearachd

Falaich an seann rabhadh rè in-chuir. Nuair a thèid am fòcas a thoirt air falbh bho shusbaint a chaidh a lìonadh, thèid an cruth a sgrùdadh; thèid rabhadh a thoirt airson fioladan riatanach falamh nuair a thèid am foirm a chur a-steach no nuair a thèid `reportValidity()` a ghairm. Ma bhios iomadh fiolad ceàrr aig an aon àm, thèid am fòcas a thoirt air ais chun a' chiad fhiolad cheàrr. Thèid am rabhadh a cheangal ris a' bhogsa in-chuir tro `aria-errormessage`, agus thèid `aria-describedby` a bha ann mar-thà a chumail.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Chan fhaod @ a bhith ann an ainm-cleachdaiche' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Ainm-cleachdaiche')
inputRequired(name)
```

- `inputRequired(input)` suidhicheas an fiolad mar riatanach. Mura h-eil cruth gnàthaichte aig bogsa teacsa àbhaisteach, cuiridh e casg air susbaint a tha dìreach làn spàsannan cuideachd. Cumaidh e spàsannan a chuir an neach-cleachdaidh a-steach ann am facal-faire.
- `inputValidity(input, message, show?)` ùraicheas an dearbhadh tùsail sa bhad agus tilleas am rabhadh a tha air a thaisbeanadh an-dràsta. Cuir `false` a-steach rè in-chuir gus an taisbeanadh a chumail air ais; cuir `true` a-steach ann an suidheachaidhean far a bheil feum air rabhadh sa bhad, leithid nuair a thèid faidhle ceàrr a thaghadh. Nuair a thèid cànan atharrachadh, leig seachad an treas paramadair gus an staid taisbeanaidh a chumail. Glanaidh sreath fhalamh mearachd gnàthaichte, ach cumaidh an dearbhadh riatanach agus an sgrùdadh crutha tùsail orra ag obair.
- `Input` ceanglaicheas am rabhadh gu fèin-obrachail. Faodar `const unbind = inputFeedback(input)` a ghairm às dèidh inneal tùsail neo-eisimeileach a chur ris, mar eisimpleir taghadair faidhle avatar. Gairm `unbind()` mus tèid a thoirt air falbh.
- Faodar `errorBox('EditError')` a chleachdadh gus nód rabhaidh aig ìre an fhoirme a chruthachadh airson toradh a tha an urra ri iomadh fiolad. Sgrìobhaidh am foirm teacsa ann nuair a thèid e às rian, agus glanaidh e e nuair a thèid an t-in-chuir atharrachadh no an oidhirp ath-dhèanamh. Cha bheir duilgheadasan lìonraidh no fàilligeadh glèidhidh buaidh air dearbhadh tùsail nam fioladan.
