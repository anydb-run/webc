# Sisselogimisstaatus ja pistikprogrammide registreerimine

`user` on kasutajaliideseta ja stiilideta puhtalt skriptipõhine infrastruktuur, mida [Auth](../Auth/) ja pistikprogrammina lisatavad sisselogimiskomponendid ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) jagavad konto staatust, sildidevahelist levitamist ja protokolli konstante.

## Üldine staatuse ja seansi liides

- `USER_ID`: praeguse sisselogitud kasutaja ID; sisselogimata olles on see `0`
- `USER`: praeguse kasutaja rida massiivina `[uid, name, state, via, account?, avatar?]`; sisselogimata olles on väärtus `null`
- `USER_LI`: kohaliku kontode nimekirja hetktõmmis
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: seob konto tagasüsteemi liidesega
- `onAuth(renderUser, showError?)`: tellib konto muutuste teateid; esimesel tellimisel käivitub kohe päring ja mängitakse tagasi uusim hetktõmmis
- `authRefresh()`: värskendab praeguse konto hetktõmmist ja teavitab samast päritolust sildu
- `setBroadcast(name)`: lülitab sisse või välja `BroadcastChannel`-i põhjal sildidevahelise kehtetuks muutumise teatise
- `use(...plugin_li)`: registreerib või asendab pistikprogrammi selle ID järgi ning tagastab puhastusfunktsiooni, mis tühistab ainult selle konkreetsed registreerimised
- `pluginLi()` / `onPlugin(fn)`: loeb või tellib praegu registreeritud pistikprogrammide nimekirja
- `sessionNew(onState?)`：Loob täielikult isoleeritud sessiooni ja pistikprogrammide registreerimise eksemplari, mis on mõeldud demostreerimiseks ja mitme eksemplari stsenaariumideks

## Protokolli konstandid

Kõik olekukoodid, režiiminumbrid ja massiiviindeksite konstandid imporditakse ühtselt failist `./ui/user/_.js`, kasutades puhtaid massiivtuupleid ilma objektiinterfeisita:

- Tulemused ja olekud: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Režiimide ja pistikprogrammide numbrid: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Pistikprogrammide tüübid: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Kontoridade indeksid: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
