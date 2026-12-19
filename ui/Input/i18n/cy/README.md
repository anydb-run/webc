# Blwch Mewnbwn Gwydr Hylifol â Label Yn Arnofio

Blwch mewnbwn label yn arnofio a gyflwynir gan CSS pur; pan nad oes unrhyw beth wedi'i fewngofnodi, mae'r label wedi'i ganolbwyntio fel arwydd yn cymryd lle, ac pan gael ffocws neu pan fydd cynnwys eisoes yno, mae'n chwyddo ac yn symud i fyny'n esmwyth i fod yn label ar y brig; ar yr un pryd mae'n allforio ffwythiant gosod ysgafn, fel y gellir diweddaru'r label a'r arwyddion yn eu lle pan newid iaith heb golli'r cynnwys a fewngofnodwyd na'r ffocws.

## Pwyntiau allweddol cysylltu

Mae angen y cynhwysydd yn unig ar gyfer mowntio. Mewn modd rhagosodedig, cynhyrchir blwch testun gwag. Mae `init(label, hint?)` yn gosod y label yn arnofio a'r awgrym ffocysu ar unwaith; rheolir gwerth y mewnbwn, statws angenrheidiol a statws analluogi'n uniongyrchol drwy'r blwch mewnbwn brodorol. Cynnwys `unmount()` cyn tynnu'r ffurflen.

Gellir defnyddio [InputPassword](https://webc.site/zh/ui/InputPassword) ar gyfer cyfrinair, a [InputCode](https://webc.site/zh/ui/InputCode) ar gyfer cod wirio. Mae'r blwch cyfrinair a'r blwch cod wirio sydd wedi'i gysylltu â chyfrif presennol ill dau yn dychwelyd `[input, init, unmount]`.

## Enghraifft o Ddefnydd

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

Gellir hefyd ysgrifennu'r strwythur canlynol yn uniongyrchol mewn tudalen HTML statig i ailddefnyddio'r arddulliau CSS pur:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Rhyngwyneb a Pharamedrau

- `Input(dom, val = '', type = 'text', cls = '')`: mowntio `<label class="Input">` i `dom` a dychwelyd `[ipt, init, unmount]`
- `ipt`: elfen `<input>` wreiddiol, gellir darllen a ysgrifennu `.value` yn uniongyrchol neu osod `.disabled = true`
- Mae `init(label, hint?)` yn diweddaru'r testun yn y lle, gan gadw'r cynnwys mewnbwn a'r ffocws. Pan fydd yr awgrym yn cael ei heithrio, clirir yr hen awgrym, ond cadwir y bylchau sydd eu hangen ar gyfer newid statws CSS.
- `unmount()`: yn dadgosod y nod a glanhau

## Dosbarthi Arddull a Disgrifiadau Cyflwr

- `.Input`: blwch mewnbwn gwydr hylifol â uchder `52px` yn ddiofyn, sy'n cefnogi lleoliad logeg RTL a cholofn ffocws arnofiol
- `.Input.Sm`: uchder cryno o `42px` a chorneli crwn o `10px`, yn addas ar gyfer bariau offer a rhesi ffurflen gyfun
- `.Input.Mono`: mae'r cynnwys a fewngofnodir yn newid i ffont lled-fain `--font-mono`, tra bod y label yn cadw'r ffont sans-serif arferol
- `.Input.Err`: cyflwr gwirio gwall; mae'r ffin, y colofn ffocws, y cwrl a'r label yn arnofio i gyd yn newid i goch rhybudd
- `input:disabled`: mae'n ymddangos yn awtomatig mewn cyflwr analluog â chefndir llwyd hanner tryloyw a chwrl analluog

## Blwch mewnbwn cyfun

- Mae `.InputStack` yn trefnu rheolwyr ffurflen yn fertigol, fel bod y neges gamgymeriad yn dilyn y blwch mewnbwn cyfatebol yn agos. Gellir newid y bwlch drwy `--input-gap`.
- Mae `.InputRow` yn arddangos y blwch mewnbwn ochr yn ochr â rheolwyr fel dewiswr cod ardal a botwm cod wirio, gyda'r blwch mewnbwn yn cymryd y gweddill o'r lled.
- Mewn modd rhagosodedig, mewnforiwch `inputAction` o `Input/action.js` a'i ddefnyddio gyda [Btn](https://webc.site/zh/ui/Btn). Mae `inputAction(dom, icon, value?, type?, cls?)` yn dychwelyd `{ input, init, row, button, unmount }`. Cyflwynwch enw dosbarth yr eicon i'r botwm, yna gosodwch enw hygyrchedd a gweithrediad clic y botwm. Mae'r switsio dangos cyfrinair a'r dewisydd dyddiad yn rhannu'r un strwythur.
- Pan ychwanegir `.InputGroup` at y rhes gyfun, gosodir y neges gamgymeriad o dan y rhes gyfan. Bydd y cod ardal, y botwm cod wirio a'r switsio dangos cyfrinair yn aros yn eu lle.

## Negeseuon camgymeriad

Cuddir yr hen neges wrth fewnbwn. Pan fydd y cynnwys a lenwyd yn colli'r ffocws, gwirir ei ffurfiant; ar gyfer meysydd angenrheidiol gwag, dangosir neges wrth anfon neu wrth alw `reportValidity()`. Pan fydd sawl maes yn anghywir ar yr un pryd, dychwelir y ffocws i'r maes anghywir cyntaf. Cysylltir y neges â'r blwch mewnbwn drwy `aria-errormessage`, gan gadw `aria-describedby` presennol.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Ni all enw defnyddiwr gynnwys @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Enw defnyddiwr')
inputRequired(name)
```

- Mae `inputRequired(input)` yn gosod y maes fel angenrheidiol. Pan nad oes ffurfiant addasedig ar gyfer blwch testun arferol, mae hefyd yn atal cynnwys gwag yn unig. Cadwir y bylchau a fewnbwnodd y defnyddiwr mewn cyfrinair.
- Mae `inputValidity(input, message, show?)` yn diweddaru'r gwiriad brodorol ar unwaith ac yn dychwelyd y neges a ddangosir ar hyn o bryd. Pan fydd yn cael ei alw wrth fewnbwn, cyflwynwch `false` i ohirio'r dangosiad; mewn sefyllfaoedd sydd angen dangos neges ar unwaith, fel dewis ffeil anghywir, cyflwynwch `true`. Wrth newid iaith, eithriwch y trydydd paramedr i gadw'r statws dangos. Mae llinell wag yn clirio'r camgymeriad addasedig, ond mae'r gwiriadau angenrheidiol a ffurfiant brodorol yn parhau i weithio.
- Mae `Input` yn cysylltu'r awgrym yn awtomatig. Ar gyfer rheolwyr brodorol annibynnol, alwch `const unbind = inputFeedback(input)` ar ôl mowntio, er enghraifft ar gyfer dewiswr ffeil argraff. Cynnwys `unbind()` cyn tynnu.
- Gellir defnyddio `errorBox('EditError')` i greu nod neges ar lefel y ffurflen ar gyfer canlyniadau sy'n cael eu pennu gan sawl maes. Bydd y ffurflen yn ysgrifennu testun ynddo pan fydd methiant, a'i glirio pan fydd y defnyddiwr yn ail-fewnbynnu neu'n ail-geisio. Ni fydd problemau rhwydwaith na methiant cadw yn newid dilysrwydd brodorol y meysydd.
