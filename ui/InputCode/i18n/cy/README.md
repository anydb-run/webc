# Mewnbwn cod wirio a chownt i lawr ailanfon

Rhowch `webc add InputCode`. Mae un gydran yn mowntio dau fwrdd mewnbwn – cyfrif a chod wirio – ac yn gosod dwy linell destun ar unwaith.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-bost', 'Cod wirio', 'Rhowch y cod wirio o’r e-bost')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` yn defnyddio e-bost yn ddiofyn; mae angen cyfrif. Os yw’r fformat yn anghywir, dangosir negys o dan y cyfrif ac atalir yr anfon. Ar gyfer ffurflen neges destun, pasiwch `'tel'`, ac yna galwch `init('Rhif ffôn', 'Cod wirio', 'Rhowch y cod wirio o’r neges destun')`.
- `init(account_label, code_label, hint?)` yn diweddaru labeli’r ddau linell a’r neges gyngor am y cod wirio yn y lle. Os caiff y neges ei hepgor, caiff y neges ar hap ei chlirio. Wrth newid iaith, cadwir gwerthoedd y mewnbwn, y ffocws a’r cownt i lawr.
- `sendCode(account, signal)` yn derbyn dynodiad testun sy’n cynnwys e-bost neu rif ffôn heb ystodion ar y penau, ynghyd ag `AbortSignal`. Gall ddychwelyd nifer yr eiliadau i’w disgwyl yn uniongyrchol, neu `Promise<number>`. Yn y demo, mae’n dychwelyd `60` yn ddiofyn, h.y. gellir ailanfon ar ôl 60 eiliad. Wrth integreiddio’n swyddogol, dylech ddefnyddio nifer yr eiliadau a ddychwelir gan y gweinydd.
- Dim ond rhifau positif sy’n cychwyn y cownt i lawr. Os yw’r gwerth dychwelyd yn `0`, nid oes wedi anfon; os caiff gwall ei godi, mae’r botwm yn argymell ailgroesynnu. Tra bo’r anfon yn mynd rhagddo, dangosir animeiddiad [Load](https://webc.site/zh/ui/Load) ar y botwm; ar ôl i’r anfon lwyddo, dangosir «Wedi’i anfon» a’r [cownt i lawr cylch](https://webc.site/zh/ui/Countdown). Wrth orffen drosodd, cyffwrdd ysgafn neu ganolbwyntio â’r bysellfwrdd, gellir gweld y neges am ailanfon. Ni ellir anfon eto tra bo’r anfon neu’r cownt i lawr yn mynd rhagddo. Pan fydd y gydran yn cael ei dad-fowntio, caiff y cais anfon ei farcio.
- Ar ôl i’r anfon lwyddo, canolbwyntir ar fwrdd mewnbwn y cod wirio. Mae `code.value` yn ddynodiad testun sy’n cadw sero ar y dechrau. Wrth newid cyfrif neu ar ôl i’r anfon lwyddo, caiff y cod wirio hen a’i neges wall gyfatebol eu clirio. Wrth ddychwelyd i’r cyfrif gwreiddiol, adferir yr amser sydd ar ôl.
- `unmount()` yn dad-fowntio’r ddau linell, yn canslo’r cais ac yn glirio’r cod wirio, y timer a’r gwrando.

## Mae’r ffurflen eisoes â bwrdd mewnbwn cyfrif

Yn yr enghraifft, mae `initSender` yn `init` a allforir gan y gydran hon.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Cod wirio', 'Rhowch y cod wirio o’r e-bost')
```

Mae `account` yn fwrdd mewnbwn gwreiddiol sydd eisoes, a reolir gan y ffurflen. Gall defnyddio’r un `mount` gadw’r cownt i lawr rhwng ffurflenni. Ar gyfer mewngofnodi drwy neges destun, cofrestru ac ailosod cyfrinair, crëir anfonwyr ar wahân, ac mae pob un yn cyfrif amser yn annibynnol.

Pan fyddwch yn cyfuno [InputPhone](https://webc.site/zh/ui/InputPhone), defnyddiwch `mount(form, phone.input, phone.number)`. Y trydydd paramedr detholol yw ffwythiant sy’n darllen llinell destun y cyfrif; defnyddir y rhif cyflawn a ddychwelir ganddo ar gyfer yr anfon, gwirio newidiadau cyfrif a’r cownt i lawr.
