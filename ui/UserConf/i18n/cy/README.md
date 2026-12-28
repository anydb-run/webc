# Cyfuno gosodiadau cyfrif wrth eu hangen

Defnyddiwch `init(load)` i greu tudalen gosodiadau, ac yn ôl trefn dangos y meysydd, defnyddiwch `push` i'w ychwanegu. Caiff pob enghraifft ei chynllunio'n annibynnol; ni ddangosir meysydd nad ydynt wedi eu hychwanegu. Dim ond un maes sydd ei angen ar y gosodiad lleiaf.

```js
const settings = init(load).push(nameField(rename))
```

Pan agorir y dudalen gosodiadau, dangosir `Load` yn gyntaf, ac ar ôl i'r data fod yn barod, dangosir y crynodeb. Dim ond pan agorir rhestr cysylltiadau y llwythir y ddewislen a'r blwch cadarnhau dileu; dangosir `Load` wrth lwytho. Dim ond pan fyddwch yn mynd i'r dudalen golygu y llwythir y gydran briodol ar gyfer mewnbwn rhif ffôn, cod gwirio, cyfrinair neu dorri delwedd. Gellir dychwelyd yn yr adeg aros, ac ni fydd canlyniadau hwyr yn goruchredu'r dudalen bresennol.

Mae'r switsch «Mae llun proffil eisoes» yn y demo yn cael ei ddefnyddio i gymharu'r ddau ffordd o uwchlwytho a thorri. Pan gauir ac agorir eto, adferir y llun proffil a gadwyd y tro diwethaf. Dim ond y demo y mae'r switsch yn effeithio arno; wrth integreiddio, penderfynir cyflwr dangos gan gyfeiriad y llun proffil yn y data.

## Meysydd cyfunol

Mae `push(...field_li)` yn dychwelyd yr un ffwythiant mowntio, sy'n cefnogi galwadau cadwynol. Os ychwanegir meysydd tra bod y dudalen ar agor, parhewig y mewnbwn a'r cyfrifell adgyrchu cod gwirio sydd eisoes.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

Mae `initAuth` yn `init` [Auth](https://webc.site/zh/ui/Auth). Gellir hefyd alw'n uniongyrchol `const unmount = settings(dom, uid, onSaved, onBack)`. Pan dderbynnir `onBack`, dangosir botwm dychwelyd ar y dudalen gartref. Ar ôl cadw'n llwyddiannus, galwir `onSaved` ddewisol i hysbysu'r tu allan i adnewyddu'r rhestr cyfrifon. Pan fyddwch yn gadael y dudalen, galwir `unmount()`.

## Ffordd olygu

- Pan nad oes llun proffil, dangosir «Llun proffil»; cliciwch y testun neu'r pensil i ddewis delwedd yn syth. Pan fo llun proffil eisoes, cliciwch y llun neu'r pensil i fynd i [ImgCrop](https://webc.site/zh/ui/ImgCrop), lle gellir ei dorri eto neu newid y llun. Dim ond ar ôl cadw y diweddarir y llun proffil.
- Defnyddir [InlineEdit](https://webc.site/zh/ui/InlineEdit) i olygu'r enw defnyddiwr yn y lle. Enter i gadw, Esc i ganslo.
- Golygir cyfrinair a manylion cyswllt ar dudalennau ar wahân. Pan fyddwch yn dychwelyd, dileir unrhyw gynnwys heb ei anfon. Ar dudalen gartref y gosodiadau, dangosir dim ond yr e-bost prif a'r rhif ffôn prif.

## Darllen data

Mae `load(uid, signal)` yn dychwelyd `[enw defnyddiwr, rhestr e-byst, rhestr rhifau ffôn, cyfeiriad llun proffil, a yw cyfrinair wedi'i osod]`. Mae pob manylion cyswllt yn `[gwerth, a yw'n brif]`. Mae gan bob math o fanylion cyswllt un eitem brif; defnyddir `[]` ar gyfer rhestr wag, a defnyddir llinell wag os nad oes llun proffil. Peidiwch â dychwelyd cyfrinair.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

Mae `uid` yn ID defnyddiwr y rhes a agorodd y gosodiadau, a gall fod yn wahanol i'r cyfrif presennol. Dylai'r gweinydd wirio cyflwr mewngofnodi a hawliau gweithredu yn ôl yr ID hwnnw. Os methir y llwytho, gellir ei ailgeisio; pan fyddwch yn gadael y dudalen gosodiadau, canslir y llwytho a anghofir canlyniadau hwyr.

## Cadw data

Gall y callback ddychwelyd y canlyniad yn uniongyrchol, neu ddychwelyd Promise. Ac eithrio uwchlwytho a anfon codau gwirio, dychwelir `1` pan fydd cadw'n llwyddiannus, `0` pan gaiff ei wrthod, a chafir eithriad yn uniongyrchol os oes gwall yn y cais. Pan fydd yn methu, cadwch y mewnbwn. Ni chaniateir anfon eto tra bo cadw'n digwydd. Ar ôl dychwelyd neu gau'r blwch deialog, parhau i weithredu'r gweithrediadau a anfonwyd eisoes; os ydynt yn llwyddo, hysbysir y tu allan i adnewyddu o hyd.

- Mae `rename(uid, name)` yn cadw'r enw defnyddiwr ar ôl tynnu gwagle o'r dechrau a'r diwedd, sy'n cyfateb i'r enw a ddangosir yn y rhestr cyfrifon.
- Mae `upload(uid, file)` yn derbyn ffeil PNG 512 × 512 a doriwyd. Os llwyddir, dychwelir cyfeiriad llun proffil y gellir ei ddangos; os methir, dychwelir llinell wag. Gellir defnyddio `avatarField(upload, renderAvatar)` i addasu dangos y llun proffil; mae `renderAvatar(dom, url)` yn dychwelyd ffwythiant dadfowntio. Rhaid i gyfeiriad y llun proffil allu cael ei ddarllen gan y canvas. Os yw'r gwerth a ddangosir yn adnodd, gellir hefyd basio trydydd paramedr `source(value, container)` i ddychwelyd cyfeiriad delwedd y gellir ei ddarllen.
- Gall y pedwerydd paramedr o `avatarField(upload, renderAvatar, source, min_size)` bennu hyd ymyl torri lleiaf ar y llun gwreiddiol. Yn ddiofyn, cadewir 256 pixell wrth ddangos 2 gwaith y maint. Pan ddefnyddir y rhifyddio diofyn, gellir ysgrifennu `avatarField(upload, undefined, undefined, 320)`. Os methir dadgodi'r delwedd neu os nad yw'r maint yn ddigonol, ni ellir ei chadw.
- Mae `changePassword(uid, current, next)` yn newid y cyfrinair. Pan osodir cyfrinair am y tro cyntaf, mae `current` yn llinell wag. Mae'r rhyngwyneb yn gwirio'r cyfrinair newydd ddwywaith; mae'r gweinydd yn gwirio'r cyfrinair presennol a'r cyfrinair newydd.

## E-byst a rhifau ffôn lluosog

Mae'r ddau fath o fanylion cyswllt yn rhannu'r un set o weithrediadau. Pan glicir y pensil am y tro cyntaf, ychwanegir newydd yn syth. Pan fo cofnodion eisoes, cliciwch y pensil i fynd i'r rhestr rheoli; gellir defnyddio'r botwm ychwanegu ar y gwaelod i ychwanegu mwy o gofnodion. Gellir golygu pob un. Gellir defnyddio dewislen y cofnodion eraill i'w gosod yn brif neu i gadarnhau eu dileu. I ddileu'r eitem brif, gosodwch un arall yn brif yn gyntaf.

- Mae `send(uid, value, signal)` yn anfon cod gwirio i e-bost neu rif ffôn newydd, ac yn dychwelyd nifer yr eiliadau a ddylid eu disgwyl cyn anfon eto. Os methir yr anfon, caiff eithriad ei godi. Pan fyddwch yn canslo'r golygu, atalir yr anfon. Mae rhifau ffôn yn cynnwys cod rhyngwladol, er enghraifft `+8613900000000`.
- Mae `save(uid, previous, value, code)` yn gwirio ac yn ychwanegu neu'n disodli manylion cyswllt. Pan ychwanegir, mae `previous` yn llinell wag, ac mae'r cofnod cyntaf yn cael ei wneud yn brif yn awtomatig. Pan ddisodlir, cadwir y cyflwr brif gwreiddiol.
- Mae `primary(uid, value)` yn gosod y gwerth penodol fel yr unig eitem brif ar gyfer y math hwnnw. Mae'r eitem brif gwreiddiol yn parhau fel cofnod arferol.
- Mae `remove(uid, value)` yn tynnu cofnod nad yw'n brif.

## Estyniad

Mae `settings.push(customField)` yn ychwanegu cydran addasol. Derbynir `customField(dom, uid, profile, onSaved, open)` gan y nod mowntio, ID defnyddiwr, data presennol, callback adnewyddu a ffwythiant i agor tudalen is. Gellir cyfuno [EditRow](https://webc.site/zh/ui/EditRow) yn y gydran; ar ôl cadw'n llwyddiannus, galwir `onSaved?.()`, a dychwelir ffwythiant dadfowntio i ryddhau ei wrandawyr a'i adnoddau ei hun.

Galwch `open(view)` i fynd i dudalen is. Mae `view(body, setTitle, back)` yn mowntio cynnwys yn `body`, yn defnyddio `setTitle(text)` i ddiweddaru'r teitl, ac yn dychwelyd ffwythiant dadfowntio. Pan fydd cadw'n llwyddiannus neu'n cael ei ganslo, galwir `back()`. Ar gyfer tudalennau amlhaen, gellir defnyddio `open(view, previous)` i bennu sut i ail-greu'r dudalen flaenorol; os caiff ei hepgor, dychwelir y dudalen gartref gosodiadau.
