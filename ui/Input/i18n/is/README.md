# Fljótandi merki: inntaksreitur úr fljótandi gleri

Fljótandi inntaksreitur úr fljótandi gleri, framkvæmdur eingöngu með CSS. Þegar ekkert hefur verið sláð inn stendur merkið miðsvæðis sem staðgengilslýsing; þegar reiturinn fær fókus eða innihald er merkinu smjúgt og stækkað upp að efri brún. Einnig er útflutt létt fjöldi til festingu, sem gerir kleift að endurnýja merki og leiðbeiningar á staðnum við skiptingu á tungumáli án þess að missa inntak eða fókus.

## Aðgangsaðferðir

Festing krefst eingangsgrunnar aðeins. Eftir sjálfgefinni stillingu er tómur textareitur búið til. `init(label, hint?)` stillir sveiflumerkingu og einbeitingarvísbendingu í einu skrefi; innskráð gildi, nauðsynleiki og óvirkt ástand eru stjórnað beint með upprunalega innskráningarreitnum. Kallaðu `unmount()` áður en eyðublaðið er fjarlægt.

Lykilorð má nota með [InputPassword](https://webc.site/zh/ui/InputPassword) og staðfestingarkóða með [InputCode](https://webc.site/zh/ui/InputCode). Bæði lykilorðsreiturinn og staðfestingarkóðareiturinn sem er bundinn við tiltekinn reikning skila `[input, init, unmount]`.

## Notkunardæmi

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

Í föstu HTML-síðu má einnig skrifa eftirfarandi uppbyggingu til að endurnýta hreinu CSS-stílna:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Viðmót og stikar

- `Input(dom, val = '', type = 'text', cls = '')`: Festir `<label class="Input">` við `dom` og skilar `[ipt, init, unmount]`
- `ipt`: Frumstætt `<input>`-element; hægt er að lesa og skrifa beint í `.value` eða stilla `.disabled = true`
- `init(label, hint?)` uppfærir textann á staðnum en varðveitir innskráð gildi og einbeitingu. Ef vísbendingin er sleppt er gömul vísbending fjarlægð, en bilunin sem CSS-stöðubreytingar þurfa á að halda eftir.
- `unmount()`: Fjarlægir hnútinn og hreinsar upp

## Stílflokkar og skýringar á ástöndum

- `.Input`: Sjálfgefinn `52px` hár inntaksreitur úr fljótandi gleri, með stuðningi fyrir RTL-staðsetningu og ljóskringlu við svif og fókus
- `.Input.Sm`: Þjappaður útgáfa með `42px` hæð og `10px` hringlaga horn, hentug í verkfærastiku og samanbundnum eyðublöðuröðum
- `.Input.Mono`: Inntakið skiptir yfir í jafnbreiddarletur `--font-mono`, en merkið heldur venjulegum sans-serif-letri
- `.Input.Err`: Ástand villukönnunar; kantur, ljóskringla við fókus, bendill og fljótandi merki skipta öll um lit í viðvörunarrauðan
- `input:disabled`: Sýnir sjálfkrafa dæmt ástand með gegnsæmi gráum bakgrunni og dæmdum bendli

## Samsettar innskráningarreitir

- `.InputStack` raðar eyðubladaþáttum lóðrétt svo að villuvísbendingar birtist beint við samsvarandi innskráningarreiti. Fjarlægðina má breyta með `--input-gap`.
- `.InputRow` stillir innskráningarreitinn og aðra þætti, svo sem landakóðavalskjá og staðfestingarkóðahnapp, hlið við hlið; innskráningarreiturinn tekur við eftirstandandi breidd.
- `inputAction` er innflutt sem sjálfgefið úr `Input/action.js` og notað ásamt [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` skilar `{ input, init, row, button, unmount }`. Gefðu hnappnum táknsafnarnafn og stilltu síðan aðgengisheiti og smellihöndun hans. Bæði lykilorðssýningarbaksturinn og dagvalskjárinn nota þetta sömu uppbyggingarform.
- Þegar `.InputGroup` er bætt við samsettu röðinni birtist villuvísbendingin neðan við alla röðina. Landakóðinn, staðfestingarkóðahnappurinn og lykilorðssýningarbaksturinn verða eftir á sínum stað.

## Villuvísbendingar

Gömul vísbending er fjarlægð þegar innskráning fer fram. Ef innskráð efni hefur verið fyllt inn er formgildið athugað þegar einbeitingin færist burt; tómir nauðsynlegir reitir fá vísbendingu þegar eyðublaðið er sent eða `reportValidity()` er kallað. Ef fleiri en einn reitur er rangur er einbeitingin færð aftur til fyrsta villureitsins. Vísbendingin er tengd innskráningarreitnum með `aria-errormessage` og `aria-describedby` sem þegar er til staðar er varðveitt.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Notandanafn má ekki innihalda @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Notandanafn')
inputRequired(name)
```

- `inputRequired(input)` stillir nauðsynleika. Ef venjulegur textareitur hefur ekki sérsniðið formgildi er einnig hindrað aðeins bil í inntaki. Lykilorð varðveitir bil sem notandinn hefur skráð.
- `inputValidity(input, message, show?)` uppfærir upprunalega gildisathugunina samstundis og skilar vísbendingunni sem birtist. Gefðu `false` þegar innskráning fer fram til að fresta sýningu, en gefðu `true` í aðstæðum þar sem vísbending þarf að birtast tafarlaust, svo sem þegar rangt skjal hefur verið valið. Þegar tungumáli er skipt skal sleppa þriðju röksemdinni til að varðveita sýningarstöðuna. Tómt strengur eyðir sérsniðinni villu, en upprunaleg nauðsynleika- og formgildisathugun virkar áfram.
- `Input` tengir vísbendingu sjálfkrafa. Fyrir sjálfstæða upprunalega stýriþætti má kalla `const unbind = inputFeedback(input)` eftir festingu, til dæmis fyrir skjalavalskjá fyrir notandamynd. Kallaðu `unbind()` áður en þátturinn er fjarlægður.
- Útkoma sem ræðst af fleiri en einum reiti má búa til sem eyðublaðsstigs-vísbendingu með `errorBox('EditError')`. Eyðublaðið skrifar texta í vísbendingareitinn þegar villan kemur fram en hreinsar hann þegar innskráning er endurtekin eða reynt er á ný. Nettruflanir og mistök við vistun breyta ekki upprunalegu gildi reitanna.
