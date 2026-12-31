# Inntak staðfestingarkóða og afturtelning fyrir endursendingu

Keyrðu `webc add InputCode`. Ein íhlutur festir tvenn inntaksreit, einn fyrir aðgangsnafn og annan fyrir staðfestingarkóða, og stillir tvær textaröðir í einu.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('Netfang', 'Staðfestingarkóði', 'Sláðu inn staðfestingarkóðann úr tölvupóstinum')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` notar netfang sem staðgildi, og aðgangsnafn skal vera gefið upp. Ef formið er ógilt birtist tilkynning undir aðgangsnafninu og endursending stöðvast. Fyrir SMS-form skal senda inn `'tel'` og kalla `init('Símanúmer', 'Staðfestingarkóði', 'Sláðu inn staðfestingarkóðann úr SMS-skilaboðunum')`.
- `init(account_label, code_label, hint?)` uppfærir báðar merkingar og ábendingu um staðfestingarkóða á staðnum. Ef ábendingin er sleppt er gömul ábending eytt. Við skiptingu á tungumáli varðveitast inntaksgildi, fókus og afturtelning.
- `sendCode(account, signal)` tekur við strengi af netfangi eða símanúmeri án upphafs- og endarýma ásamt `AbortSignal`. Fallið getur beint skilað fjölda sekúndna eða `Promise<number>`. Dæmið skilar `60` sem staðgildi, þ.e. endursending er leyfð eftir 60 sekúndur. Við formlega innleiðingu skal treysta á fjölda sekúndna sem þjónninn skilar.
- Aðeins jákvæð tala ræsir afturtelningu. Gildið `0` merkir að engin sending fór fram, og ef villa birtist á bendir hnappurinn til að reyna aftur. Á meðan sending fer fram sýnir hnappurinn [Load](https://webc.site/zh/ui/Load)-hreyfimynd, og eftir heppilega sendingu birtast „Sentað“ og [hringlaga afturtelning](https://webc.site/zh/ui/Countdown). Með því að fara yfir hnappinn með bendli, snertingu eða fókusi frá lyklaborði má sjá ábendingu um endursendingu. Ekki má endursenda á meðan sending eða afturtelning er í gangi. Þegar íhluturinn er aflýstur er sendingarbeiðni hætt.
- Eftir heppilega sendingu fæst fókusinn á inntaksreit staðfestingarkóðans. `code.value` er strengur sem varðveitir núllstafi í upphafi. Þegar aðgangsnafni er skipt út eða sending tekst eru gamli staðfestingarkóðinn og samsvarandi villuábending eytt í einu. Þegar farið er aftur á upprunalega aðgangsnafnið er eftirstandandi tími endurheimtur.
- `unmount()` aflýsir báðum röðum, hættir beiðninni og hreinsar staðfestingarkóða, tímara og hlustanir.

## Formið hefur þegar inntaksreit fyrir aðgangsnafn

Í dæminu er `initSender` sú `init` sem þessi íhlutur útflýtur.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Staðfestingarkóði', 'Sláðu inn staðfestingarkóðann úr tölvupóstinum')
```

`account` er til staðar innfæddur inntaksreitur sem formið sér um. Með því að endurnýta sömu `mount` má varðveita afturtelningu milli forma. Fyrir SMS-innskráningu, skráningu og endurstillingu lykilorðs er búið til sérstakt sendingartæki fyrir hvert tilvik, og hvert þeirra heldur eigin afturtelningu.

Þegar [InputPhone](https://webc.site/zh/ui/InputPhone) er notað í samsetningu skal nota `mount(form, phone.input, phone.number)`. Valfrjálsa þriðja fæðin er fall sem les streng með aðgangsnafninu; sending, eftirlit á breytingum á aðgangsnafni og afturtelning nota allar hið fulla númer sem fallið skilar.
