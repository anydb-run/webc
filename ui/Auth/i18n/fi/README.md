# Kirjautuminen, rekisteröityminen ja useiden tilejen vaihtaminen

Suorita `webc add Auth`. Jos tarvitset sisäänrakennetun asetussivun, suorita lisäksi `webc add UserConf`. Liitetään ensin tilityörajapinta ja valitaan sen jälkeen, mitkä kirjautumistavat otetaan käyttöön. Sähköpostiparoli, puhelinnumeroparoli, tekstiviestivahvistus ja kolmannen osapuolen vahvistus voidaan ottaa käyttöön erikseen.

Tilien tilat voidaan tilata itsenäisesti. Lomake ja tililuettelo ladataan vasta, kun kirjautumisikkuna avataan tai upotettu näkymä liitetään. Odottelun aikana näytetään `Load`. Kun ponnahdusikkuna suljetaan, myöhässä saapuvia moduuleja ei enää liitetä.

## Tilityöhallinnan alustaminen

`init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` -funktion viisi ensimmäistä parametria ovat sovelluksen tarjoamia funktioita. Esimerkissä `initSettings` on [UserConf](https://webc.site/zh/ui/UserConf) -komponentin `init`-funktio. Kuudes parametri on asetussivun liitämisfunktio; jos se jätetään pois, asetukset-välilehti piilotetaan. Seitsemäs parametri on käyttäjäsopimuksen Markdown-osoite. Jos vain sopimus vaaditaan, kuudenneksi annetaan `undefined`.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Tili-asetukset

Nykyisen tilin ja muiden kirjautuneiden tilejen toimintavalikoissa voidaan näyttää kohta ”Asetukset”. Sen valitsemisella valitun tilin tiedot avautuvat samassa ponnahduskerroksessa, ja nykyinen kirjautunut käyttäjä säilyy. Vasemmassa yläkulmassa on paluu luetteloon, ja alareunan sulkemispainike lopettaa ponnahdusikkunan. Uloskirjautuneilla tileillä ei ole asetukset-välilehteä.

`settings(dom, uid, refresh, onBack)` liittää asetukset käyttäjä-ID:n perusteella ja palauttaa purkufunktion. Mukautetun asetussivun on kutsottava `onBack()` palatakseen tililuetteloon. Kun tiedot on tallennettu onnistuneesti, kutsutaan `refresh()` tililuettelon päivittämiseksi. [UserConf](https://webc.site/zh/ui/UserConf) -komponentilla voidaan lisätä järjestyksessä profiilikuva, käyttäjätunnus, useita sähköpostiosoitteita, useita puhelinnumeroita, salasana ja mukautettuja kenttiä. Esimerkissä vahvistuskoodi on `123456` ja alkuperäinen salasana on `demo`. Muutokset säilyvät vain nykyisellä sivulla.

## Mitä onnistuneet kirjautumiset palauttavat?

Sähköpostiparoli, puhelinnumeroparoli, tekstiviestivahvistuskoodi ja kolmannen osapuolen kirjautuminen palauttavat onnistuessaan kaikki `[uid, name]`. Myös rekisteröityminen ja kirjautuminen sekä tilienvaihto palauttavat nämä kaksi arvoa. `uid` on palvelimen osoittama positiivinen kokonaisluku, joka on käyttäjä-ID, ja `name` on käyttäjänimen merkkijono. Käyttöliittymässä näytetään käyttäjänimi, mutta tilioperaatioissa käytetään aina `uid`:tä.

- `loginEmail(email, password)` palauttaa onnistuessaan `[1, 'Mira']`.
- `loginPhone(phone, password)` ja `loginSms(phone, code)` palauttavat samalle tilille kirjautuessaan molemmat `[4, 'Noah']`.
- `authorize(type_id, uid)` palauttaa WeChat-vahvistuksen onnistuessa esimerkiksi `[1042, '林夏']`.

Yllä oleva on esimerkkidataa. Kaikki backendin takaisinsoitot voivat palauttaa tuloksen suoraan tai palauttaa Promise-objektin, joka ratkaistaan kyseiseksi tulokseksi. Kun kirjautuminen onnistuu, palvelimen on jo muodostettava istunto, jotta seuraava `accountLi()`-kysely lukee samat `uid`- ja `name`-arvot ja rivin tila on `CURRENT`.

## Mitä tililuettelo palauttaa?

`accountLi()` palauttaa tilerivejä sisältävän taulukon. Jokaisen rivin muoto on `[uid, name, state, method, account?, avatar?]`. Jos tietoja ei ole, palautetaan `[]`. Jos kysely epäonnistuu, heitetään virhe ja käyttöliittymä tarjoaa yrittämismahdollisuuden uudelleen.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` ja `name` ovat samat kuin kirjautumisen tuloksessa. Jokaiselle käyttäjälle on yksi rivi. Kun sama puhelinnumero siirretään salasana-kirjautumisesta tekstiviestikirjautumiseen, alkuperäisen rivin `method` päivitetään.
- `state` ilmaisee tilin tilan. `CURRENT` (2) on nykyinen tili, `SIGNIN` (1) on muu kirjautunut tili ja `EXITED` (0) on uloskirjautunut tili. Enintään yksi rivi voi olla nykyinen tili.
- `method` on kirjautumistavan numero. Sähköposti on `EMAIL` (1), puhelinnumeroparoli on `PHONE` (5) ja tekstiviesti on `SMS` (4). Kolmannen osapuolen kirjautumisessa käytetään suoraan `setProvider`-määrittelyssä olevaa alustatunnistetta.
- `account` on sähköpostiosoite tai puhelinnumero merkkijonona, joka näytetään luettelossa ja täytetään uudelleen kirjautumista varten. Puhelinnumeroissa säilytetään suuntanumero ja alkuun tulevat nollat. Jos tili ja käyttäjänimi ovat identtiset, ne näytetään vain kerran.
- `avatar` on valinnainen [profiilikuvan](https://webc.site/zh/ui/Avatar) osoite. Kun kolmannen osapuolen tilillä on profiilikuva, viidennelle sarakkeelle jätetään tyhjä merkkijono; jos profiilikuvaa ei ole, rivi voidaan päättää jo neljännen sarakkeen jälkeen. Jos osoitetta ei ole annettu tai kuva ei lataudu, profiilikuvaa, käyttäjänimen alkukirjainta eikä paikkamerkkikuvaa ei näytetä. Profiilikuva sijaitsee rivin lopussa, ja uloskirjautuneen tilin profiilikuva näytetään harmaana.

Esimerkiksi merkinnässä `[1042, 'Lin Xia', CURRENT, 15]` `1042` tunnistaa käyttäjän ja `15` WeChatin. Taustajärjestelmä palauttaa vain alustan ID:n, ja lista sekä kirjautumispainike käyttävät samaa `setProvider`-alustan nimeä: kiinankielisessä käyttöliittymässä näytetään "WeChat" ja englanninkielisessä "WeChat". Käyttöliittymä ei näytä käyttäjän ID:tä eikä alustan ID:tä.

## Vaihtaminen, uloskirjautuminen ja poistaminen

- `switchAccount(uid)` vaihtaa kirjautuneelle tilille tai siirtyy nykyiseen tiliin. Onnistuessaan palauttaa `[uid, name]`.
- `signout(uid)` kirjauttaa ulos yhdeltä tililtä. Onnistuessaan palauttaa `ACCEPTED`, säilyttää rivin ja muuttaa sen tilan arvoon `EXITED`.
- `signoutAll()` kirjauttaa ulos kaikilta tämän laitteen tileiltä. Onnistuessaan palauttaa `ACCEPTED` ja säilyttää kaikki tietueet.
- `forget(uid)` poistaa palvelimelta tämän laitteen luettelossa olevan uloskirjautuneen tilin näyttötietueen. Onnistuessaan palauttaa `ACCEPTED`. Käyttäjä voi silti kirjautua uudelleen.

`ACCEPTED`-arvo on `1`. Jos yllä olevat operaatiot hylätään, palautetaan `REJECTED` (0). Jos pyyntöön liittyy poikkeus, heitetään virhe. Operaation aikana painikkeen kohdalla näytetään [Load](https://webc.site/zh/ui/Load)-animaatio. Onnistumisen jälkeen luettelo haetaan uudelleen, ja epäonnistumisen yhteydessä voidaan yrittää uudelleen.

Ponnahdusikkunan sulkeminen lopettaa vain käyttöliittymän odottelun. Jo lähetetyt kirjautumis-, rekisteröintiohje-, salasanan palautus-, vaihto-, uloskirjautus- ja poisto-operaatiot jatkavat suorittamistaan. Kun istuntotieto on muutettu onnistuneesti, Auth päivittää edelleen tilassa olevan tililuettelon ja ilmoittaa muutoksesta muille välilehdille. Vain vahvistuskoodin lähettämiseen liittyvä `send`-takaisinsoitto vastaanottaa `AbortSignal`-signaalin.

## Kirjautumistapojen käyttöönotto tarpeen mukaan

Kukin kanava määritetään kerrallaan. Kirjautumistarkistus epäonnistuessaan palauttaa `REJECTED` (0), rekisteröimätön tili palauttaa `NOT_REGISTERED` (-1) ja anomaliasta aiheutuu virhe. Vakiot tuodaan kaikki tiedostosta `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` ottaa sähköpostipohjaisen salasanan kirjautumisen käyttöön.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` määrittää yhtenäisesti tekstiviestin ja puhelinnumeropohjaisen salasanan kirjautumisen.
- Jos käytetään vain puhelinnumeropohjaista salasanaa, kutsutaan `setSms(undefined, loginPhone)`. Jos käytetään vain tekstiviestiä, kutsutaan `setSms(loginSms, undefined, sendSms)`. Kirjautumissivulla kanavia vaihdetaan [TabLine](https://webc.site/zh/ui/TabLine) -komponentilla. Kun molemmat puhelinnumeropohjaiset kirjautumistavat ovat käytössä, vaihtoehtoja vaihdetaan »Puhelinnumerolla kirjautuminen« -tekstin vieressä olevalla [DropChoice](https://webc.site/zh/ui/DropChoice) -komponentilla. Otsikko säilyy ennallaan, ja nuoli ilmaisee parhaillaan käytössä olevan tavan. Puhelinnumero säilytetään, mutta salasana ja vahvistuskoodi tyhjennetään.
- Uusi määrittäminen korvaa koko kanavan. `offEmail()`, `offSms()` tai `offProvider()` -kutsuilla voidaan poistaa vastaavasti koko palautuskutsuryhmä.

## Puhelimen suuntanumero

Puhelinnumeropohjaisessa salasanan kirjautumisessa, tekstiviestikirjautumisessa, rekisteröitymisessä ja salasanan palauttamisessa käytetään samaa [InputPhone](https://webc.site/zh/ui/InputPhone) -komponenttia. Suuntanumeroa, alueen nimeä tai kahden merkin aluetunnusta voi hakea, ja kokonaisen numeron voi liittää puhelinnumerokenttään. Kirjautumistapaa tai käyttöliittymän kieltä vaihdettaessa täytetty numero ja suuntanumero säilytetään.

Auth kutsuu `setName('auth')` ja tallentaa viimeksi syötetyn puhelinnumeron, suuntanumeron ja alueen laitteen localStorage-tietovarastoon kohtaan `webc:phone:auth`. Tiedot synkronoidaan saman alkuperän välilehtien välillä, mutta salasanoja ja vahvistuskoodia ei tallenneta. Kun kirjautuminen toistetaan tietylle tilille, tallennetut tiedot täytetään ensisijaisesti uudelleen. Jos tietoja ei ole, oletussuuntanumero päätellään nykyisen käyttöliittymän kielen perusteella. Kun puhelinnumero tyhjennetään, suuntanumero säilytetään. Myös muut samalla laitteella käyttäjät voivat nähdä tallennetut numerot.

Kaikki puhelinnumeroihin liittyvät palautuskutsut vastaanottavat plusmerkin ja suuntanumeron sisältävän merkkijonon. Jos esimerkiksi valitaan +86 ja syötetään `13800000000`, lähetysvaiheessa kutsutaan `sendSms(SMS, '+8613800000000', signal)` ja tarkistuksessa `loginSms('+8613800000000', '123456')`. Myös tili-listalla numerot täytetään uudelleen tässä muodossa. Suuntanumeroa vaihdettaessa vahvistuskoodi tyhjennetään, mutta alkuperäiseen numeroon palattaessa aiemmin aloitettu uudelleenlähetyslaskenta jatkuu.

## Rekisteröityminen ja salasanan palauttaminen

Sähköpostille ja puhelinnumerolle käytetään samaa palautuskutsujen muotoa. `account` tarkoittaa kyseisen kanavan sähköpostiosoitetta tai puhelinnumeroa, ja `code` on etunollat säilyttävä vahvistuskoodimerkkijono. Tarkistus epäonnistuessaan palauttaa `REJECTED`, ja anomaliasta aiheutuu virhe.

- `send(kind, account, signal)` palauttaa onnistuessaan sekuntimäärän seuraavaan lähetysyritykseen asti. Esimerkissä palautetaan oletusarvona `60`, mutta tuotantokäytössä käytetään palvelimelta palautettua sekuntimäärää. `kind` voi olla tekstiviestikirjautuminen `SMS` (4), rekisteröityminen `SIGNUP` (2) tai salasanan palauttaminen `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) laskee ajan erikseen käyttötarkoituksen, kanavan ja tilin mukaan. Lähetyspainike on poissa käytöstä sekä lähetyksen aikana että laskennan ajan.
- `reset(account, newPassword, code)` palauttaa onnistuessaan `ACCEPTED`. Tällä kanavalla on määritettävä sekä vahvistuskoodin lähetys että salasanan kirjautuminen. Onnistumisen jälkeen palataan kyseisen kanavan salasanan kirjautumissivulle.
- `signup(account, name, password, code)` rekisteröi tilin ja kirjautuu sisään. Onnistuessaan se palauttaa `[uid, name]`. Tällä kanavalla on määritettävä myös vahvistuskoodin lähetys. Jos kirjautuminen palauttaa `NOT_REGISTERED`, rekisteröintiprosessi voidaan käynnistää. Jos vain rekisteröityminen on käytössä, voidaan kutsua `setEmail(loginEmail, send, undefined, signup)`.
- Kun rekisteröintiä tai salasanan palauttamista napsautetaan, käytettävissä olevien kanavien perusteella päätetään, mikä sisäänkäyntipiste näytetään. Jos molemmat ovat käytössä, käyttäjä valitsee ensin puhelinnumeron tai sähköpostiosoitteen. Jos vain yksi on käytössä, tiedot täytetään suoraan, eikä käytettävissä olevia kanavia ole, sisäänkäyntipiste piilotetaan. Valintasivulle palattaessa sähköpostiosoite ja puhelinnumero säilytetään erikseen. Salasanakenttänä käytetään samaa [InputPassword](https://webc.site/zh/ui/InputPassword) -komponenttia.
- Jos `agreementUrl` määritetään, rekisteröintipainikkeen alapuolelle näytetään »Käyttöehtosopimus«. Napsauttamalla sopimus avataan [BoxMd](https://webc.site/zh/ui/BoxMd) -komponentilla, ja osoitteessa oleva `$LANG` korvataan nykyisellä kielellä. Sopimuksen sulkemisen jälkeen lomake ja vahvistuskoodin laskenta säilyvät ennallaan. Jos osoite jätetään pois, koko rivi piilotetaan.

## Kolmannen osapuolen kirjautuminen

`setProvider(authorize, provider_li)` näyttää alustat annetussa järjestyksessä. Valtakirjapalautuskutsu on `authorize(type_id, uid)`.

- Kun alustapainiketta napsautetaan, `uid` on `0`. Jos kirjautuminen tehdään uudelleen jo kirjautuneelta tililtä, välitetään kyseisen rivin numeroitu käyttäjä-ID, jotta saman alustan useat tilit voidaan erottaa toisistaan.
- Valtakirja onnistuessaan palauttaa `[uid, name]`. Jos esimerkiksi käyttäjä »Lin Xia« kirjautuu WeChatin kautta, pääriville näytetään »Lin Xia« ja alariville »WeChat«.
- Jos käyttäjä peruuttaa valtakirjan, palautetaan suoraan `return` tai `null`. Ponnahdusikkuna säilyttää alkuperäisen sivun, täytetyt tiedot ja aiemmat ilmoitukset, joten yritys voidaan tehdä uudelleen. Vain nimenomainen `NOT_REGISTERED`-palautus käynnistää rekisteröintiprosessin määritetyn mukaisesti.
- Alustan tyyppi-ID vastaa palvelimen tilitietueiden `method`-kenttää. Käytetään toisistaan poikkeavia positiivisia kokonaislukuja, jotka eivät kuulu välille `1`–`5`.

```js
const offProvider = setProvider(authorize, [
  ['Yritystili', 'CompanyLogin', 21],
  ['Yhteistyökumppani', 'PartnerLogin', 22]
])
```

Jokainen rivi on muodossa `[näytettävä nimi, CSS-luokan nimi, tyyppi-ID]`. Kuvakkeina käytetään SVG-taustakuvia. Sama luokanimi käytetään sekä [DropBar](https://webc.site/zh/ui/DropBar) -komponentin rivipainikkeessa että [DropGrid](https://webc.site/zh/ui/DropGrid) -ponnahduspaneelissa.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/provider_li.js` tuottaa yhdeksän alustan esimerkkiluettelon ja lataa siihen liittyvät tyylit. Tyyppi-ID:t voi valita, järjestää ja muokata liiketoimintasi mukaisesti. Täydellistä muokattavuutta varten riittää, että tuot `setProvider`-moduulin ja tarjoat omat tyylisi.

## Istunnot ja synkronointi

- `onAuth(renderUser, showError?)` hakee tilin ensimmäisen tilauksen yhteydessä ja välittää sen jälkeen nykyisen käyttäjä-ID:n sekä luettelon funktiolle `renderUser(uid, rows)`. Jos nykyistä tiliä ei ole, ID on `0`. Haun epäonnistuessa kutsutaan ainoastaan `showError(error)`. Kummankaan palautuskutsun ei tarvitse palauttaa arvoa.
- `setBroadcast('app:auth')` ottaa käyttöön samalta lähteeltä tulevien välilehtien synkronoinnin. Kanava lähettää ainoastaan päivitysilmotuksen, ja kukin sivu hakee tilin itse. Kun sovellus muuttaa istuntoa jossain muualla, kutsutaan `await authRefresh()`. Se odottaa tämän päivityksen valmistumista, ja luettelo toimitetaan `onAuth`-palautuskutsun kautta.
- `init`, `onAuth` ja jokainen `setXxx` palauttavat oman siivousfunktion. Sivulta poistuttaessa tilaus lopetetaan kutsumalla `offWatch()`. Sovellusta vaihdettaessa asetukset vapautetaan kutsumalla `offAccounts()`, `offEmail()` jne.
- Eristettyjä kirjautumisinstansseja varten käytetään nimetyä vientiä `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` palauttaa kyseisen kanavan palautuskutsujen taulukon, `providerLi()` palauttaa `[valtuutustoiminto, alustaluettelo]`, `renderAvatar` renderöi tilin avatarin ja `phone_name` määrittää puhelinnumeron luonnoksen nimen. Palautuksena saadaan erillinen instanssi `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Moduulin oletusvienti jakaa sovellustason instanssin `setEmail`-, `setSms`- ja `setProvider`-toimintojen kanssa.

## Ponnahdusikkunat ja upotukset

`authOpen(dom?)` on jo yhdistetty komponenttiin [Box](https://webc.site/zh/ui/Box), ja se kiinnittyy oletusarvoisesti sivun juurisolmuun. Onnistuneen kirjautumisen tai tilinvaihdon jälkeen palautuksena saadaan `[uid, name]`. Suljettaessa, keskeytettäessä tai ennen alkuperäistä latautumista palautetaan `false`. Fokus palautetaan ponnahdusikkunan sulkemisen jälkeen. Ponnahdusikkuna on suljettava manuaalisesti sivun purkamisen yhteydessä, jolloin voidaan kutsua `const [result, close] = authDialog(dom)` ja odottaa samaa tulosta komennolla `await result`.

Upotetussa käytössä käytetään oletusvientia `Auth`. Kiinnitä komponentti kutsumalla `const unmount = Auth(dom, onDone)`. Onnistuessa kutsutaan valinnainen palautuskutsu `onDone([uid, name])`. Sivulta poistuttaessa kutsutaan `unmount()`.

## Esittelytilit ja -salasanat

Esittely ei muodosta yhteyttä todelliseen palveluun, joten älä syötä oikeaa salasanaa. Napsauta «Nollaa esittely» palauttaaksesi alkuperäiset tilit.

- Mira · `mira@example.com` · salasana `demo` · nykyinen tili
- Kai · `kai@example.com` · salasana `demo` · kirjautuneena; napsauta vaihtaaksesi tiliä
- Alex · `demo@example.com` · salasana `demo` · kirjautunut ulos; napsauta kirjautuaksesi uudelleen
- Syötä sähköpostikirjautumissivulle `new@example.com` ja mikä tahansa esittelysalasana, ja valitse lähetettyäsi «Rekisteröidy sähköpostitse». Sähköpostiosoite on jo täytetty, ja nimimerkin sekä salasanan voit määrittää itse. Puhelinkirjautumisessa valitse +86 ja syötä `13800000000` sekä salasana `demo`. Voit myös vaihtaa tekstiviestikirjautumiseen. Rekisteröinnin, salasanan nollaamisen ja tekstiviestikirjautumisen esittelytunnus on aina `123456`. Lähetysaikana näytetään ainoastaan latausanimaatio, ja lähetyspainike on poissa käytöstä sekä lähetyksen aikana että 60 sekunnin uudelleenlähetyslaskennan ajan. Lähetys onnistuttua painikkeessa näytetään «Tarkistuskoodi lähetetty» sekä jäljellä olevat sekunnit, ja syöttökenttää voi edelleen täyttää.
- Kolmannen osapuolen tilien kirjautuminen tukee Googlea, Applea, GitHubia, Microsoftia, WeChatia, Telegramia, Discordia, GitLabiä ja Facebookia. Napsauta pudotusnuolta nähdäksesi lisää kirjautumistapoja. WeChatin esittelykäyttäjä on «Lin Xia». Kielen vaihtaminen muuttaa ainoastaan alustojen näkyviä nimiä. Kaikki valtuutukset ovat paikallista simulointia.

## Monen välilehden synkronointi

Avaa samassa selaimessa kaksi esittelysivua ja avaa kummallakin tili luettelo. Vaihtamalla Kai-tiliin ensimmäisellä sivulla nykyinen tili nousee toisella sivulla automaattisesti luettelon kärkeen. Kokeile myös kirjautumista ulos tai tilin poistamista. Käynnissä olevat kirjautumis- ja rekisteröintilomakkeet säilyttävät syötetyn sisällön.

Esittely käyttää samalta lähteeltä tulevaa paikallista tallennustilaa taustapalvelun simulointiin. Tili luettelo jakaa ainoastaan numeerisen ID:n, kirjautumistilan ja kirjautumistavan. Puhelinnumeroa käsitellään erikseen tunnisteella `webc:phone:auth-demo`. Napsauttamalla «Nollaa esittely» tiedot poistetaan. Nimimerkki ja salasana tallennetaan ainoastaan nykyisen sivun muistiin, ja muut sivut näyttävät itse luodut tilit muodossa «Esittelykäyttäjä». Varsinaisessa käytössä radiokanava määritetään `setBroadcast`-komennolla.

## Kirjautuminen ja tilien hallinta

- Nykyinen tili on aina luettelon ensimmäisenä. Siirry kyseiselle tilille napsauttamalla tilariviä tai oikealla olevaa nuolta. Napsauttamalla ulos kirjautunutta tiliä voit kirjautua uudelleen.
- Työpöytäkäytössä, kun tilariviin kohdistetaan hiiri tai se valitaan näppäimistöllä, toimintopainikkeet näkyvät avatarin kohdalla. Kosketuslaitteilla toimintopainikkeet ovat aina näkyvissä. Napsauta tilin oikealla puolella olevaa pudotuskolmiota ja valitse «Kirjaudu ulos» poistuaksesi kyseiseltä tililtä. Napsauttamalla roskakoria voit poistaa ulos kirjautuneen tilin näkyvän merkinnän.
- Luettelon alareunan oikealla oleva «Kirjaudu ulos kaikista» kirjauttaa ulos kaikista tämän laitteen tileistä, mutta säilyttää merkinnät. Kaikista ulos kirjautumisen jälkeen näytetään ainoastaan «Lisää tili».
- Jos tilejä on paljon, luettelo vie enintään 40 % näytön korkeudesta. Sivustoa voi selata vieritysrullalla, kosketuksella tai vetämällä vierityspalkkia.
- Napsauta vasemmalla olevaa «Lisää tili» -painiketta avataksesi kirjautumislomakkeen ja paina vasemman yläkulman paluunuolta palataksesi tili luetteloon. Kun rekisteröintiin tai salasanan nollaamiseen on kaksi tapaa, lomakkeen paluunuoli palaa ensin valintasivulle ja vasta sen jälkeen aiempaan kirjautumistapaan. Tekstiviestikirjautumisesta rekisteröintiin siirryttäessä puhelinnumero säilytetään paluussa, mutta tarkistuskoodi tyhjennetään.
- Kolmannen osapuolen kirjautumispainikkeet järjestetään yhdelle riville käytettävissä olevan tilan mukaan. Jos tilaa ei ole riittävästi, napsauta «Lisää kirjautumistapoja» avataksesi kuvakepaneelin. Valitse alusta nuolinäppäimillä ja paina Enter-kohdinaa kirjautuaksesi.
- Sähköpostilla ja puhelimella kirjautumisen välillä voidaan vaihtaa. Vaihtamisen yhteydessä sähköpostiosoite ja puhelinnumero säilytetään, mutta salasana ja vahvistuskoodi tyhjennetään. Salasanan palauttaminen onnistuttua käyttäjä ohjataan takaisin kyseisen kanavan salasanan kirjautumissivulle.
