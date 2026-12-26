# Ustawi wa uingizaji wa kioo cha kimiminika wenye lebo inayoelea

Ustawi wa uingizaji wenye lebo inayoelea uliotekelezwa kwa kutumia CSS pekee; wakati hakuna maudhui yaliyowekwa, lebo huwekwa katikati kama maelekezo ya nafasi, na ustawi unapopangiliwa au tayari una maudhui, lebo hupungua na kupanda kwa laini hadi iwe lebo ya juu; pia hutolewa utendaji mwepesi wa kufunga ili wakati wa kubadilisha lugha, lebo na maelekezo viweze kusasishwa mahali pake bila kupoteza maudhui yaliyowekwa wala nafasi ya kupangilia.

## Mambo muhimu ya kuunganisha

Kwa kuunganisha, inahitajika tu kontena. Kwa chaguo-msingi huzalisha kisanduku cha maandishi kilichopitwa. `init(label, hint?)` huweka lebo inayoelea na maelekezo ya kulenga mara moja; thamani ya ingizo, hali ya lazima na hali ya kuzuiwa hudhibitiwa moja kwa moja kupitia kisanduku cha ingizo cha asili. Kabla ya kuondoa fom, ita `unmount()`.

Kwa nenosiri, unaweza kutumia [InputPassword](https://webc.site/zh/ui/InputPassword); kwa msimbo wa uthibitishaji, unaweza kutumia [InputCode](https://webc.site/zh/ui/InputCode). Kisanduku cha nenosiri na kisanduku cha msimbo wa uthibitishaji kilichoambatishwa na akaunti iliyopo zote hurejesha `[input, init, unmount]`.

## Mifano ya matumizi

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

Ukurasa wa HTML usiobadilika pia unaweza kuandika moja kwa moja muundo ufuatao ili kutumia tena mitindo ya CSS pekee:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Vizio na vigezo

- `Input(dom, val = '', type = 'text', cls = '')`: Huunganisha `<label class="Input">` kwenye `dom` na kurejesha `[ipt, init, unmount]`
- `ipt`: Elementi halisi ya `<input>`; unaweza kusoma na kuandika moja kwa moja `.value` au kuweka `.disabled = true`
- `init(label, hint?)` huasili maandishi mahali pake, huku ikihifadhi maudhui ya ingizo na mahali palipolengwa. Ikiwa maelekezo hayatajatwa, maelekezo ya zamani huondolewa, na nafasi inayohitajika kwa kubadilisha hali za CSS huhifadhiwa.
- `unmount()`: Huondoa kiungo na kufuta rasilimali zake

## Maelezo ya madarasa ya mitindo na hali

- `.Input`: Ustawi wa kioo cha kimiminika wenye lebo inayoelea wa urefu wa `52px` kwa sasa; huunga mkono uwekaji wa upande kwa mantiki ya RTL na duara la mwanga la kupangilia
- `.Input.Sm`: Mfumo mfupi wenye urefu wa `42px` na pembe za duara za `10px`; unaofaa kwa mistari ya zana na mfululizo wa fomula
- `.Input.Mono`: Maudhui ya uingizaji hubadilishwa kuwa herufi zenye upana sawa `--font-mono`, huku lebo ikibaki kuwa herufi za kawaida zisizo na mikia
- `.Input.Err`: Hali ya uthibitisho wa hitilafu; ukingo, duara la mwanga la kupangilia, kanda ya kuandika na lebo inayoelea hubadilika pamoja kuwa nyekundu ya onyo
- `input:disabled`: Huonyesha kiotomatiki hali iliyozuiwa yenye mandharinyuma ya kijivu yasiyo wazi kabisa na kanda ya kuandika iliyozuiwa

## Kisanduku cha ingizo kilichoundwa kwa pamoja

- `.InputStack` huorodhesha vidhibiti vya fom kwa mstari wa wima, ili maelekezo ya hitilafu yafuate moja kwa moja kisanduku cha ingizo kinachohusika. Ukaribu unaweza kubadilishwa kwa `--input-gap`.
- `.InputRow` hufanya kisanduku cha ingizo kionekane sambamba na vidhibiti kama vile chaguo la msimbo wa nchi na kitufe cha msimbo wa uthibitishaji; kisanduku cha ingizo huchukua upana uliosalia.
- `inputAction` huagizwa kwa chaguo-msingi kutoka `Input/action.js`, hutumika pamoja na [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` hurejesha `{ input, init, row, button, unmount }`. Ingiza jina la darasa la ikoni ya kitufe, kisha uweke jina la upatikanaji na tabia ya kubofya kwa kitufe. Kiwambo cha kuonyesha nenosiri na chaguo la tarehe hutumia muundo huu huo.
- Baada ya kuongeza `.InputGroup` kwenye mstari ulioundwa kwa pamoja, maelekezo ya hitilafu huwekwa chini ya mstari mzima. Msimbo wa nchi, kitufe cha msimbo wa uthibitishaji na kiwambo cha kuonyesha nenosiri hubaki mahali pake.

## Maelekezo ya hitilafu

Wakati wa kuingiza, maelekezo ya zamani hufichwa. Maudhui yaliyotolewa tayari huhakikiwa kuhusu muundo wakati wa kutoelekezwa; sehemu zisizojazwa ambazo ni lazima hutoa maelekezo wakati wa kutuma au kuita `reportValidity()`. Wakati sehemu kadhaa zina hitilafu kwa wakati mmoja, lengo hurudi kwenye sehemu ya kwanza yenye hitilafu. Maelekezo huambatishwa na kisanduku cha ingizo kupitia `aria-errormessage`, huku `aria-describedby` iliyopo ikiendelea kuhifadhiwa.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Jina la mtumiaji halipaswi kujumuisha @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Jina la mtumiaji')
inputRequired(name)
```

- `inputRequired(input)` huweka sehemu kuwa ya lazima. Kwa masanduku ya kawaida ya maandishi yasiyo na muundo maalumu, pia huzuia maudhui yaliyo wazi kabisa. Nenosiri hihifadhi nafasi zilizowekwa na mtumiaji.
- `inputValidity(input, message, show?)` huasili mara moja uthibitishaji wa asili na kurejesha maelekezo yanayoonyeshwa kwa sasa. Ingiza `false` wakati wa kuingiza ili kuchelewesha kuonyesha; katika hali kama vile kuchagua faili isiyo sahihi ambako maelekezo yanahitaji kuonyeshwa mara moja, ingiza `true`. Wakati wa kubadilisha lugha, puuza paramita ya tatu ili kuhifadhi hali ya kuonyesha. Mstari mtupu huondoa hitilafu maalumu, lakini uthibitishaji wa asili wa sehemu za lazima na muundo bado hufanya kazi.
- `Input` huambatisha maelekezo kiotomatiki. Vidhibiti vya asili vinavyotengwa, baada ya kuunganishwa unaweza kuita `const unbind = inputFeedback(input)`, kwa mfano kwenye chaguo la faili ya picha ya wasifu. Kabla ya kuondoa, ita `unbind()`.
- Matokeo yanayotokana na sehemu kadhaa yanaweza kutumia `errorBox('EditError')` kuunda kiungo cha maelekezo cha kiwango cha fom, inayoweka maandishi inaposhindwa, na kuyafuta wakati wa kuingiza upya au kujaribu tena. Tatizo la mtandao na kushindwa kuhifadhi havibadili uthabiti wa asili wa sehemu.
