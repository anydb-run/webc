# Stilla aðgangsaðferðir eftir þörfum

Byggðu stillusíðu með `init(load)` og bættu við reiti í sýningar röð með `push`. Hver eining er stillt sjálfstæð; reitir sem ekki eru bættir við birtast ekki. Lágmarksstilling nægist með einum reiti.

```js
const settings = init(load).push(nameField(rename))
```

Þegar stillusíða er opnuð er fyrst sýnt `Load`, og yfirlit er birt þegar gögn eru tilbúin. Valmynd og eyðingarstaðfesting eru aðeins hlaðnir þegar listi yfir tengi er opnaður; í hleðslu er sýnt `Load`. Hlutar fyrir innskráningu á símanúmeri, staðfestikóða, lykilorði eða myndefjörn eru aðeins hlaðnir þegar opnað er stillingsblað. Hægt er að fara aftur í bíðatíma; seint komin niðurstaða mun ekki yfirskrifa núverandi blað.

Stillingin «Höfuðmynd til staðar» í sýningunni er notuð til að bera saman tvo aðganga: hleðslu og skurð. Þegar hún er lokuð og opnast aftur endurheimtast síðast vistuð höfuðmynd. Stillingin hefur aðein áhrif á sýninguna; við innlimun er sýningarástandið ákveðið af vistunarstað höfuðmyndar í gjögnunum.

## Samansettir reitir

`push(...field_li)` skilar sömu festifalli, sem styður kólkköll. Ef reitar eru bætt við meðan síða er opinn, verða til staðar innslit og tímakvarði sögnakóða varðveittir.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` er `init` í [Auth](https://webc.site/zh/ui/Auth). Einnig er hægt að kalla beint `const unmount = settings(dom, uid, onSaved, onBack)`. Þegar `onBack` er sent, birtist afturhnappur á fyrri síðu. Þegar vistun tekst er valfrjálst `onSaved` kallað til að boða ytri uppfrjálsun reitastafs. Þegar farið er úr síðu er `unmount()` kallað.

## Aðferðir við ritstjórnun

- Þegar engin profílmynd er, birtist «Profílmynd». Smelltu á textann eða grimmuna til að velja mynd beint. Ef profílmynd er þegar á stað, smelltu á myndina eða grimmuna til að fara í [ImgCrop](https://webc.site/zh/ui/ImgCrop), þar sem hægt er að skera aftur eða skipta um mynd. Profílmyndin er aðeins uppfærð eftir vistun.
- Notendanafn er ritstýrt á staðnum með [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter vistar og Esc hatar.
- Lykilorð og hafnstaðir eru ritstýrt á sérstökum síðum. Þegar farið er til baka er óvistað efni hendað. Aðalsíða stillinga sýnir aðeins aðalnetfang og aðalsímanúmer.

## Upplestur gagna

`load(uid, signal)` skilar `[notendanafn, netfangaskrá, símanúmeraskrá, vefslóð profílmyndar, hvort lykilorð sé sett]`. Hver hafnstaður er `[gildi, hvort aðalefni]`. Hver tegund hafnstaðar hefur eitt aðalefni. Tómi listi er `[]` og ef engin profílmynd er, er gildið tomur strengur. Ekki skila lykilorði.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` er notendaauðkenni (ID) þeirrar línu sem opnaði stillingar, og getur verið annað en auðkenni núverandi notanda. Þjónustan á að athuga innskráningu og aðgerðarheimildir samkvæmt þessu ID. Ef lestur mistakist er hægt að reyna aftur. Þegar fjarlægst stillingarsíðuna er lesturinn hættur og seint komnar niðurstöðum er hunað á.

## Geymsla upplýsinga

Kallaður getur beint skilað niðurstöðu eða skilað Promise. Til að undanskilja upplhöggun ogSending á auðkenningartölu, geymslumaður skilar `1`, hataður skilar `0`, og villur í beiðum eru kastaðar beint. Við mistök er inntak geymt. Endurtekning á geymslu er bannað meðan geymsla á stað. Eftir að skeyta eða loka uppkallaðu box, sendtar aðgerðir ganga áfram, og eftir árangur er ytri uppfærsla tilkynnt.

- `rename(uid, name)` geymir notandanafn án bils í byrjun og lok, samsvarandi sýningarnafni í aðganalisting.
- `upload(uid, file)` tekur við klippaða 512 × 512 PNG-skrá. Við árangur skilar sýnilega myndainnslá, við mistök skilar tóman streng. Hægt er að nota `avatarField(upload, renderAvatar)` til að sérsmíða myndasýningu. `renderAvatar(dom, url)` skilar falli sem losar. Myndainnslá þarf að vera lesanleg af myndplata. Ef sýningargildi er efnisauðkenning, er hægt að senda þriðja þáttinn `source(value, container)` sem skilar lesanlega myndainnslá.
- `avatarField(upload, renderAvatar, source, min_size)` – fjórði þátturinn setur lágmarkshliðarsíðu við klippu á upprunalegri mynd. Sem sjálfgefið er 256 mynts haldið við 2× sýningu. Að sjálfgefnu gáðu er hægt að skrifa `avatarField(upload, undefined, undefined, 320)`. Geymsla er ómöguleg ef myndalestur mistakast eða stærð er ónægileg.
- `changePassword(uid, current, next)` breytir lykilorði. Við fyrstu stillingu er `current` tómu strengur. Gáin staðfestir nýtt lykilorð tvisvar og þjónustanatíðar staðfestir núverandi og nýtt lykilorð.

## Fleiri netfang og símanúmer

Baðir tegundir tengimáta deila sömu aðgerðum. Við fyrsta smell á penna bæst beint. Ef skrá er til staðar, smellur opnar stýrilista og plús-takkur neðst bætir fleiri skráningum. Hver skrá er breytileg. Valmynd annars má merkja sem megin eða staðfesta eyðingu. Til að eyða meginatriði, merkist annað sem megin áður.

- `send(uid, value, signal)` sendir auðkenningartölu á nýtt netfang eða símanúmer og skilar bíðutíma í sekúndum til endursendingar. Ef sending mistakast er villa kastað. Ef ritgerð er hættað er sending hættað. Símanúmer inniheldur alþjóðasvæðisnúmer, til dæmis `+8613900000000`.
- `save(uid, previous, value, code)` staðfestir og bætir við eða skiptir um tengimáta. Við bætingu er `previous` tómu strengur og fyrsta er sjálfkrafa megin. Við skiptingu er upphaflegur meginstaður varðveittur.
- `primary(uid, value)` setur tiltekið gildi sem eina meginatriði af þessari tegund. Upphaflegt meginatriði heldst sem venjulegri grein.
- `remove(uid, value)` eyðir venjulegum greinum þ.e. þeim sem eru ekki megin.

## Útvíkkun

`settings.push(customField)` bætir við eigin smíð. `customField(dom, uid, profile, onSaved, open)` tekur við festa punkt, notanda-ID, núverandi upplýsingum, uppfærslukallaður og falli sem opnar undirsíðu. Smíð getur sameinað [EditRow](https://webc.site/zh/ui/EditRow), kallar `onSaved?.()` eftir geymslumaður og skilar falli sem losar eigin hlýðnir og auðlind.

Kallað `open(view)` opnar undirsíðu. `view(body, setTitle, back)` festur innihald í `body`, kallað `setTitle(text)` uppfærir titil og skilar falli sem losar. Kallað `back()` eftir geymslu eða höfuð. Fjölaga síður geta notað `open(view, previous)` til að tilgreina hvernig forritið er endurbyggt, og ef það er slemt kemur aftur á stillingarforsíðuna.
