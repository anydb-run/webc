# Bejelentkezés, regisztráció és több fiók közötti váltás

Futtassa a `webc add Auth` parancsot; ha beépített beállítási oldalra is szüksége van, futtassa a `webc add UserConf` parancsot is. Először kösse össze a fiókkezelő interfészt, majd válassza ki, mely bejelentkezési módokat kívánja engedélyezni. Az e-mail, a telefonszámhoz tartozó jelszó, az SMS és a külső hitelesítés egyenként is engedélyezhető.

A fiókok állapotára külön is lehet előfizetni. Az űrlap és a fióklista csak akkor töltődik be, amikor megnyitják a bejelentkezőablakot, vagy beágyazott nézetet csatolnak; a várakozás alatt a `Load` jelenik meg. Az ablak bezárása után a késett modulok nem csatolódnak.

## A fiókkezelés inicializálása

Az `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` első öt paramétere az alkalmazás által biztosított függvények. A példában az `initSettings` a [UserConf](https://webc.site/zh/ui/UserConf) `init` függvénye. A hatodik paraméter a beállítási oldal csatolási függvénye; elhagyása esetén a beállítások elérhetősége elrejtődik. A hetedik paraméter a felhasználói megállapodás Markdown-címe. Ha csak a megállapodást kell megadni, a hatodik helyre az `undefined` értéket kell átadni.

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

## Fiókbeállítások

A jelenlegi fiók és a többi bejelentkezett fiók műveletmenüjében is megjelenik a „Beállítások" gomb. Megkattintásakor az ugyanabban a rétegben megnyílik a kiválasztott fiók adatai, miközben a jelenlegi bejelentkezett azonosító megmarad. A bal felső sarokban visszatérhet a listához, az alul található bezáró gomb pedig bezárja az ablakot. A kijelentkezett fiókoknál nincs beállítási lehetőség.

A `settings(dom, uid, refresh, onBack)` függvény a felhasználói azonosító alapján csatolja a beállításokat, és visszaadja az elcsatolási függvényt. Egyedi beállítási oldal esetén az `onBack()` hívásával térhet vissza a fióklistához. Az adatok sikeres mentése után hívja meg a `refresh()` függvényt a fióklista frissítéséhez. A [UserConf](https://webc.site/zh/ui/UserConf) segítségével sorrendben adhat hozzá profilképet, felhasználónevet, több e-mailcímet, több telefonszámot, jelszót és egyéni mezőket. A bemutatóban az `123456` ellenőrzőkódot használják, az eredeti jelszó pedig `demo`. A módosítások csak az aktuális oldalon maradnak meg.

## Mit ad vissza a sikeres bejelentkezés?

E-mail-jelszavas, telefonszámhoz tartozó jelszavas, SMS-ellenőrzőkódos és külső hitelesítéses bejelentkezés után egyaránt `[uid, name]` kerül visszaadásra. A regisztráció és bejelentkezés, valamint a fiókváltás szintén ezt a két értéket adja vissza. Az `uid` a szerver által kiosztott pozitív egész számú felhasználói azonosító, a `name` pedig a becenév stringje. A kezelőfelület a becenevet jeleníti meg, a fiókkezeléshez azonban mindig az `uid` kerül használatra.

- A `loginEmail(email, password)` sikeres hívása `[1, 'Mira']` értéket ad vissza.
- Amikor a `loginPhone(phone, password)` és a `loginSms(phone, code)` ugyanahhoz a fiókhoz jelentkezik be, mindkettő `[4, 'Noah']` értéket ad vissza.
- Amikor a `authorize(type_id, uid)` sikeresen hitelesít WeChaten, például `[1042, '林夏']` értéket ad vissza.

A fentiek bemutatóadatok. Minden backend-visszahívás közvetlenül visszaadhatja az eredményt, de olyan Promise-et is visszaadhat, amely erre az eredményre oldódik fel. Sikeres bejelentkezés esetén a szervernek már létre kell hoznia az ülést; a következő `accountLi()` lekérdezésnél ugyanazt az `uid`-t és `name`-et kell látni, az adott sor állapota pedig `CURRENT` lesz.

## Mit ad vissza a fióklista?

Az `accountLi()` fióksorok tömbjét adja vissza, ahol minden sor formátuma `[uid, name, state, method, account?, avatar?]`. Nincs rekord esetén `[]` kerül visszaadásra. A lekérdezés sikertelenségekor hiba kerül kiváltásra, a kezelőfelület pedig újrapróbálási lehetőséget kínál.

```js
const rows = [
  [1042, 'Lin Hszia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- Az `uid` és a `name` megegyezik a bejelentkezési eredménnyel. Minden felhasználó egy sort kap. Amikor ugyanaz a telefonszám jelszavas bejelentkezésről SMS-es bejelentkezésre vált, az eredeti sor `method` értéke frissül.
- A `state` a fiók állapotát jelöli. A `CURRENT` (2) a jelenlegi fiókot, a `SIGNIN` (1) a többi bejelentkezett fiókot, az `EXITED` (0) pedig a kijelentkezett fiókot jelenti. Legfeljebb egy sor lehet jelenlegi fiók.
- A `method` a bejelentkezési mód számkódja. Az e-mailhez `EMAIL` (1), a telefonszámhoz tartozó jelszóhoz `PHONE` (5), az SMS-hez pedig `SMS` (4) tartozik. Külső hitelesítés esetén közvetlenül a `setProvider` platformazonosítója kerül beírásra.
- Az `account` az e-mail- vagy telefonszám stringje, amelyet a lista megjelenítéséhez és az újbóli bejelentkezéskori előfeltöltéshez használnak. A telefonszámoknál a területi előhívó és a kezdő nulla is megmarad. Ha a fiók megegyezik a becenévvel, csak egyszer jelenik meg.
- Az `avatar` opcionális [profilkép](https://webc.site/zh/ui/Avatar) útvonala. Ha a külső fióknak van profilképe, az ötödik oszlop üres stringgel töltendő; profilkép hiányában a sor közvetlenül a negyedik oszlopnál zárható. Ha az útvonal nem került átadásra, vagy a betöltés sikertelen, nem jelenik meg sem profilkép, sem a becenév első karaktere, sem helyettesítő kép. A profilkép a sor végén található; a kijelentkezett fiókok profilképe szürke.

Például `[1042, '林夏', CURRENT, 15]` esetén a `1042` a felhasználót, a `15` pedig a WeChat-ot azonosítja. A backend kizárólag a platformazonosítót adja vissza; a lista és a bejelentkező gomb a közös `setProvider` platformnevet használja: a kínai nyelvű felületen WeChat, az angol nyelvű felületen szintén WeChat néven jelenik meg. A felület nem jeleníti meg felhasználói- vagy platformazonosítót.

## Váltás, kijelentkezés és eltávolítás

- A `switchAccount(uid)` átvált egy bejelentkezett fiókra, vagy megnyitja a jelenlegi fiókot; siker esetén `[uid, name]` kerül visszaadásra.
- A `signout(uid)` kijelentkeztet egy fiókból; siker esetén `ACCEPTED` kerül visszaadásra, a sor megmarad, állapota pedig `EXITED` lesz.
- A `signoutAll()` kijelentkeztet az összes, ezen a gépen tárolt fiókból; siker esetén `ACCEPTED` kerül visszaadásra, az összes rekord megmarad.
- A `forget(uid)` eltávolítja a szerverről a helyi listában lévő, már kijelentkezett fiók megjelenítési rekordját; siker esetén `ACCEPTED` kerül visszaadásra. A felhasználó ezt követően újra bejelentkezhet.

Az `ACCEPTED` értéke `1`. Ha a fenti műveleteket elutasítják, `REJECTED` (0) kerül visszaadásra; hiba esetén hiba kerül kiváltásra. A művelet alatt a gomb helyén a [Load](https://webc.site/zh/ui/Load) animáció jelenik meg. Sikeres művelet után a lista újrakérdezésre kerül, sikertelenség esetén pedig lehetőség van az újrapróbálásra.

Az ablak bezárása csak a kezelőfelület várakozását fejezi be. A már elküldött bejelentkezési, regisztrációs, jelszó-visszaállítási, váltási, kijelentkezési és eltávolítási műveletek továbbra is végrehajtódnak. Az ülés módosításának sikeres végrehajtása után az Auth frissíti a továbbra is előfizető fióklistát, és értesíti a többi lapot. Csak az ellenőrzőkód elküldéséért felelős `send` visszahívás fogad el `AbortSignal` jelet.

## Bejelentkezési módok igény szerinti engedélyezése

Minden csatorna egyszer konfigurálható. Sikertelen bejelentkezési hitelesítés esetén `REJECTED` (0), nem regisztrált fiók esetén `NOT_REGISTERED` (-1) kerül visszaadásra, kérés hibájakor hiba dobásra. Az állandók mind a `./ui/Auth/_.js` fájlból importálódnak.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- A `setEmail(loginEmail, send?, reset?, signup?)` funkció engedélyezi az e-mail-jelszavas bejelentkezést.
- A `setSms(loginSms, loginPhone, send, reset?, signup?)` funkció egységesen konfigurálja az SMS-es és a mobiljelszavas bejelentkezést.
- Csak telefonos jelszóval hívható a `setSms(undefined, loginPhone)`. Csak SMS-sel hívható a `setSms(loginSms, undefined, sendSms)`. A bejelentkező oldal a [TabLine](https://webc.site/zh/ui/TabLine) elemet használja a csatornák váltásához. Ha mindkét telefonos bejelentkezési mód engedélyezve van, a „Telefonos bejelentkezés” melletti [DropChoice](https://webc.site/zh/ui/DropChoice) elemmel lehet váltani. A cím változatlan marad, a nyíl az aktuális módot jelzi. A telefonszám megmarad, a jelszó és az ellenőrző kód törlődik.
- Az újbóli konfigurálás lecseréli a teljes csatornát. A `offEmail()`, `offSms()` vagy `offProvider()` hívása külön-külön leiratkoztatja a teljes visszahívási csoportot.

## Telefonos országkód

A telefonos jelszavas bejelentkezés, az SMS-es bejelentkezés, a regisztráció és a jelszó-visszaállítás közösen használja az [InputPhone](https://webc.site/zh/ui/InputPhone) elemet. Országkód, régió neve vagy kétbetűs régiókód megadásával szűrhet, illetve a teljes számot beillesztheti a telefonszám mezőbe. A bejelentkezési mód vagy a felület nyelvének váltásakor megőrzi a már megadott számot és országkódot.

Az Auth a `setName('auth')` hívással a legutóbb megadott telefonszámot, országkódot és régiót a helyi localStorage `webc:phone:auth` kulcsában tárolja. Az azonos eredetű lapok között szinkronizálódik, jelszót és ellenőrző kódot nem tárol. Adott fiók újbóli bejelentkezésekor előnyben részesíti az adott fiók előtöltését. Ha nincs rekord, a jelenlegi felületi nyelv alapján következteti ki az alapértelmezett országkódot. A telefonszám törlése után az országkód megmarad. A megosztott eszközön mások is láthatják a mentett számot.

Minden telefonos callback pluszjellel és országkóddal ellátott karakterláncot kap. Például a +86 kiválasztásakor és a `13800000000` megadásakor küldéskor a `sendSms(SMS, '+8613800000000', signal)`, ellenőrzéskor a `loginSms('+8613800000000', '123456')` hívódik. A fióklista is ezzel a formátummal töltődik vissza. Az országkód váltása után törlődik az ellenőrző kód; az eredeti számra visszaválasztva folytatható az eredeti újraküldési visszaszámlálás.

## Regisztráció és jelszó-visszaállítás

Az e-mail és a mobiltelefon közösen használja az alábbi callback-formátumot. Az `account` az aktuális csatorna e-mail-címe vagy telefonszáma, a `code` a vezető nullákat megtartó ellenőrző kód karakterlánca. Sikertelen ellenőrzés esetén `REJECTED` értéket ad vissza, kérési hiba esetén hibát dob.

- A `send(kind, account, signal)` sikeres hívás esetén a következő engedélyezett küldésig hátralévő másodperceket adja vissza. A demó alapértelmezésben `60`-at ad vissza; éles integrációnál a szerver által visszaadott másodpercek az irányadók. A `kind` értéke SMS-bejelentkezés `SMS` (4), regisztráció `SIGNUP` (2) vagy jelszó-visszaállítás `RESET` (3). Az [InputCode](https://webc.site/zh/ui/InputCode) felhasználási cél, csatorna és fiók szerint külön számlál; küldés közben és a visszaszámlálás alatt a küldés gomb le van tiltva.
- A `reset(account, newPassword, code)` sikeres hívás esetén `ACCEPTED` értéket ad vissza. Ehhez a csatornához egyszerre kell beállítani az ellenőrző kód küldését és a jelszavas bejelentkezést. Siker esetén visszatér a csatorna jelszavas bejelentkezési oldalára.
- A `signup(account, name, password, code)` regisztrál és bejelentkezik, siker esetén `[uid, name]` értéket ad vissza. Ehhez a csatornához az ellenőrző kód küldését is be kell állítani. Ha a bejelentkezés `NOT_REGISTERED` értéket ad vissza, megkezdhető a regisztrációs folyamat. Ha csak a regisztráció van engedélyezve, a `setEmail(loginEmail, send, undefined, signup)` hívható meg.
- A Regisztráció vagy a Jelszó visszaállítása gombra kattintva a bejelentkezési pontot az adott művelethez elérhető csatornák alapján kell meghatározni. Ha mindkettő támogatott, először a mobilszám vagy az e-mail cím megadását kell választani; ha csak az egyik érhető el, azt közvetlenül kell kitölteni; ha pedig nincs elérhető csatorna, a bejelentkezési pontot el kell rejteni. A visszaállítás után az e-mail címet és a mobilszámot külön-külön meg kell őrizni. A jelszómezőhöz az [InputPassword](https://webc.site/zh/ui/InputPassword) komponens újrahasznosítható.
- Ha meg van adva az `agreementUrl`, a regisztrációs gomb alatt megjelenik a „Felhasználói megállapodás". Kattintásra a dokumentum az [BoxMd](https://webc.site/zh/ui/BoxMd) segítségével nyílik meg, és a cím `$LANG` helyettesítője a jelenlegi nyelvre cserélődik. A megállapodás bezárása után az eredeti űrlap és az ellenőrzőkód visszaszámlálása megmarad. Ha a cím elmarad, az egész sort el kell rejteni.

## Harmadik féltől származó bejelentkezés

A `setProvider(authorize, provider_li)` a platformokat a lista sorrendjében jeleníti meg. A hitelesítési visszahívás: `authorize(type_id, uid)`.

- A platform gombra kattintáskor az `uid` értéke `0`. Ha egy már kijelentkezett fiókot újra hitelesítenek, az adott sor numerikus felhasználói azonosítóját kell átadni, hogy meg lehessen különböztetni az ugyanazon a platformon lévő több fiókot.
- Sikeres hitelesítés esetén `[uid, name]` kerül visszaadásra. Ha például „Lin Xia" felhasználó WeChat-ön keresztül jelentkezik be, a fő sorban „Lin Xia", az alatta lévő sorban pedig „WeChat" jelenik meg.
- Ha a felhasználó lemondja a hitelesítést, közvetlenül `return`-elést kell végrehajtani, vagy `null` értéket kell visszaadni. Az előugró ablak megőrzi az eredeti oldalt, a kitöltött adatokat és az eredeti üzenetet, így a művelet újra megpróbálható. Csak a kifejezetten visszaadott `NOT_REGISTERED` esetén indul el a konfigurációnak megfelelően a regisztrációs folyamat.
- A platformok típusazonosítói megegyeznek a szerveroldali fiókbejegyzések `method` mezőjének értékével; egymástól eltérő, pozitív egész számok legyenek, és kerüljék az `1` és `5` közötti értékeket.

```js
const offProvider = setProvider(authorize, [
  ['Céges fiók', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Minden sor `[Megjelenítési név, CSS-osztálynév, Típusazonosító]` formátumú. Az ikonokhoz SVG-háttérképet kell használni. Ugyanaz az osztálynév egyszerre vonatkozik a [DropBar](https://webc.site/zh/ui/DropBar) sorbeli gombjára és a [DropGrid](https://webc.site/zh/ui/DropGrid) előugró paneljére.

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

A `./ui/Auth/providers.js` kilenc platform mintalistáját biztosítja, és importálja a kapcsolódó stílusokat. Az üzleti igények szerint kiválaszthatók, rendezhetők és módosíthatók a típus-ID-k. Teljes testreszabáshoz csak az `setProvider` importálása és saját stílusok megadása szükséges.

## Munkamenet és szinkronizálás

- Az `onAuth(renderUser, showError?)` az első feliratkozáskor lekérdezi a fiókot, majd a jelenlegi felhasználói azonosítót és a listát továbbítja az `renderUser(uid, rows)`-nak. Aktív fiók hiányában az azonosító `0`. Sikertelen lekérdezéskor csak a `showError(error)` hívódik meg. A két visszahíváshoz nem szükséges visszatérési érték.
- A `setBroadcast('app:auth')` engedélyezi az azonos forrású lapok szinkronizálását. A csatorna csak frissítési értesítést küld, minden oldal önállóan lekérdezi a fiókot. Ha az alkalmazás máshol módosítja a munkamenetet, akkor hívja az `await authRefresh()` függvényt. Ezzel várakozik a frissítés befejezéséig, a listát az `onAuth` adja tovább.
- Az `init`, az `onAuth` és minden `setXxx` függvény különálló takarító függvényt ad vissza. A lap elhagyásakor hívja az `offWatch()` függvényt az előfizetés megszüntetéséhez. Alkalmazás váltáskor hívja az `offAccounts()`, az `offEmail()` stb. függvényeket a konfiguráció felszabadításához.
- Elszigetelt bejelentkezési példányhoz a név szerinti exportált `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')` függvényt használja. A `methods(channel)` a megadott csatorna visszahívóinak tömbét adja vissza, a `providerLi()` az `[hitelesítési függvény, platformlista]` párt, a `renderAvatar` a fiók profilképét rendereli, a `phone_name` a telefonszám vázlatának neve. Visszaadja az elszigetelt példány `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` függvényeit; a modul alapértelmezett exportja és a `setEmail`, `setSms`, `setProvider` alkalmazási szintű közös példányt használ.

## Modal és beágyazás

Az `authOpen(dom?)` [Box](https://webc.site/zh/ui/Box)-hoz kötött, alapértelmezetten a lap gyökércsomójára csatolódik. Sikeres bejelentkezés vagy fiókváltás esetén `[uid, name]`-t ad vissza, bezárás, törlesztés vagy inicializálás hiányakor `false`-t. Bezárás után a fókusz visszaáll. Ha a lap leépülésekor manuálisan bezárni kell a modalt, akkor hívja a `const [result, close] = authDialog(dom)` kifejezést, és `await result`-tel szerezze meg azonos eredményt.

Beágyazott használat esetén a modul alapértelmezett exportját, az `Auth`-t használja. Csatoláshoz hívja a `const unmount = Auth(dom, onDone)` kifejezést, siker esetén futtassa az opcionális `onDone([uid, name])` visszahívást. A lap elhagyásakor hívja az `unmount()` függvényt.

## Automatikusan megnyitja a modalt, ha a kérés bejelentkezést igényel

Futtassa a `webc add api` parancsot, és hajtson végre [init(url)](https://webc.site/zh/ui/api) az alkalmazás belépési pontjában. Az alapértelmezett konfiguráció a [Auth.hix](https://webc.site/zh/ui/Auth.hix) fájlon keresztül kezeli a `NeedSignin` hibát. A párhuzamos kérések egyetlen modalt használnak, minden kérés megtartja az eredeti hibát. Bejelentkezés után az üzleti logika dönt el, hogy újrapróbálja. Ha csak független bejelentkezési űrlapot használ, nem kell konfigurálni az RPC-t.

Ha a generált bejelentkezési RPC-t a fiók interfészhez csatolja, az eredeti visszatérési értéket meg kell őrizni. A bejelentkezési interfésznek vendég hozzáférést is lehetővé kell tennie.

```js
setEmail(loginRpc)
```

## Demófiók és jelszó

A demó nem kapcsolódik valós szolgáltatáshoz, ne adjon meg valós jelszót. A „Demó visszaállítása" gombra kattintva visszaállítja az eredeti fiókot.

- Mira · `mira@example.com` · Jelszó `demo` · Aktuális fiók
- Kai · `kai@example.com` · Jelszó `demo` · Bejelentkezve, kattintással válthat
- Alex · `demo@example.com` · Jelszó `demo` · Kijelentkezve, kattintással újrabelép
- Az e-mail bejelentkező lapon adja meg a `new@example.com` címet és bármely demó jelszót; beküldés után válassza a „Regisztrálás e-mailen keresztül" opciót, az e-mail cím már be van töltve, a becenév és jelszó szabadon megadható. Mobilbejelentkezéshez válassza a +86 előtagot, és írja be a `13800000000` számot, jelszó `demo`, SMS-bejelentkezésre is válthat. Regisztráció, jelszó visszaállítás és SMS-bejelentkezés demó ellenőrző kódja mind `123456`. Küldés közben csak Load animáció jelenik meg; a küldés alatt és a 60 másodperes újraküldő visszaszámlálás alatt a küldés gombja le van tiltva. Sikeres küldés után a gombon a „Kód kiküldve" szöveg és a hátralévő másodpercek jelennek meg, a mező továbbra is kitölthető.
- Harmadik féltől származó fiók bejelentkezés elérhető Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab és Facebook platformokon. A lenyíló nyílra kattintva több bejelentkezési módot próbálhat ki. A WeChat demófelhasználója: „Lin Xia". Nyelvváltás csak a platform megjelenített nevét módosítja. Minden hitelesítés helyi szimuláció.

## Több lapon belüli szinkronizálás

Ugyanabban a böngészőben nyisson meg két demólapot, és mindkettőben nyissa meg a fióklistát. Az első lapon váltsa át a Kaira, a második lapon az aktív fiók automatikusan a tetejére kerül. Próbálja ki a kijelentkezést vagy fiók eltávolítását is. A kitöltés alatt álló bejelentkezési és regisztrációs űrlapok megőrzik a beírt adatokat.

A demó az azonos forrású helyi tárolást használja háttérszimulációként; a fióklista csak a numerikus azonosítók, a bejelentkezési állapot és a bejelentkezési mód osztható meg. A telefonszám külön a `webc:phone:auth-demo` kulcs alatt tárolódik, a „Demó visszaállítása" gombra kattintva törölhető. A becenév és jelszó csak az aktuális lap memóriájában van, a többi lap a saját fiókot „Demó felhasználó"-ként jeleníti meg. Valódi használat esetén a `setBroadcast` függvénnyel konfigurálja a broadcast-csatornát.

## Bejelentkezés és fiókkezelés

- Az aktuális fiók mindig az első helyen jelenik meg. A fiók használatához kattintson a sorra vagy a jobb nyílra. Kijelentkezett fiókra kattintva újbel bejelentkezhet.
- Asztali nézetben, ha az egeret a fiók sorára helyezi, vagy billentyűzetről fókuszálja a sort, a profilkép helyén megjelenik a műveleti gomb. Érintőképernyős eszközön a műveleti gombok mindig láthatók. A fiók jobb oldalán lévő lenyíló háromszögre kattintva a „Kijelentkezés" opcióval kiléphet. A kukára kattintva törölheti a kijelentkezett fiók megjelenítési rekordját.
- A lista jobb alsó sarkában lévő „Kijelentkezés mindenből" gomb kijelentkeztet a gépen lévő összes fiókból, a rekordok megmaradnak. Teljes kijelentkezés után csak a „Fiók hozzáadása" gomb jelenik meg.
- Több fiók esetén a lista a nézetmagasság 40%-át nem haladja meg; görgetőkerék, érintés vagy sáv húzásával böngészheti.
- A bal oldali „Fiók hozzáadása" gombra kattintva a bejelentkezési űrlaphoz jut; a bal felső sarokban lévő visszanyíllal visszatérhet a fióklistához. Ha a regisztrációnak vagy visszaállításkor két módja van, az űrlap visszanyílja először a kiválasztási oldalra, majd az eredeti bejelentkezési módra visz vissza. SMS-bejelentkezésből regisztrációba váltsa, és visszatérve a telefonszám megmarad, az ellenőrző kód törlődik.
- A harmadik féltől származó bejelentkezési gombok a rendelkezésre álló szélesség szerint egy sorba rendeződnek. Ha nincs elég hely, a „További bejelentkezési módok" gombra kattintva ikonpanel nyílik; nyílgombokkal választhat platformot, Enterre nyomva bejelentkezhet.
- Az e-mailes és a mobilos bejelentkezés között lehet váltani. A váltáskor az e-mail-cím és a telefonszám megmarad, a jelszó és az ellenőrző kód azonban törlődik. A jelszó sikeres visszaállítását követően a rendszer visszatér az adott csatorna jelszavas bejelentkezőlapjához.
