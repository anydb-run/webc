# Bejelentkezési állapot és bővítményregisztráció

A `user` egy kezelőfelület- és stílusmentes, tisztán szkriptalapú infrastruktúra, amelyet az [Auth](../Auth/) és a különféle csatlakoztatható bejelentkezési komponensek ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) használnak a fiók állapotának megosztására, a lapok közötti értesítési szétküldésre és a protokollállandók kezelésére.

## Globális állapot és munkamenet-kezelés

- `USER_ID`: a jelenleg bejelentkezett felhasználó azonosítója; bejelentkezés hiányában `0`
- `USER`: a jelenlegi felhasználó adatait tartalmazó tömb `[uid, name, state, via, account?, avatar?]`; bejelentkezés hiányában `null`
- `USER_LI`: a helyi fióklista pillanatképe
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: a fiók backend-felületéhez való csatlakoztatás
- `onAuth(renderUser, showError?)`: előfizetés a fiókváltozásokra; az első előfizetéskor azonnal lekérdezi az adatokat, majd visszajátsza a legfrissebb pillanatképet
- `authRefresh()`: frissíti a jelenlegi fiók pillanatképét, és értesíti az azonos forrásból származó lapokat
- `setBroadcast(name)`: engedélyezi vagy letiltja a `BroadcastChannel`-alapú lapok közötti érvénytelenítési értesítést
- `use(...plugin_li)`: a bővítmény azonosítója alapján regisztrálja vagy lecseréli a bővítményt; visszaadja azt a tisztítófüggvényt, amely kizárólag az általa végzett regisztrációt szünteti meg
- `pluginLi()` / `onPlugin(fn)`: lekérdezi, illetve előfizet a jelenleg regisztrált bővítmények listájára
- `sessionNew(onState?)`: teljesen elkülönített munkamenetet és bővítményregisztrációs példányt hoz létre bemutató- és többpéldányos használat esetén

## Protokollállandók

Az összes állapotkód, módszám és tömbindex-állandó egységesen a `./ui/user/_.js` fájlból kerül importálásra; kizárólag tömbalapú tuple-kommunikáció használatos, objektumalapú interfészek nincsenek:

- Eredmények és állapotok: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Módok és bővítményszámok: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Bővítménytípusok: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Fióksor-indexek: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
