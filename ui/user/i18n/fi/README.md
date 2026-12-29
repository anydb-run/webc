# Kirjautumistila ja laajennusten rekisteröinti

`user` on rajapinnaton ja tyylitön puhtaasti skriptipohjainen infrastruktuuri, jota [Auth](../Auth/) ja liitettävät kirjautumiskomponentit ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) käyttävät tilin tilan, välilehtien välisen ilmoituskanaavan ja protokollavakioiden jakamiseen.

## Globaali tila ja istunnon rajapinta

- `USER_ID`: kirjautuneen käyttäjän ID; kirjautumattomassa tilassa arvo on `0`
- `USER`: nykyisen käyttäjän rivi-taulukko `[uid, name, state, via, account?, avatar?]`; kirjautumattomassa tilassa arvo on `null`
- `USER_LI`: tämän laitteen tili-listan tilannekuva
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: linkittää tilin backend-rajapinnan
- `onAuth(renderUser, showError?)`: tilaa tilin muutoksia; ensimmäinen tilaus käynnistää välittömästi kyselyn ja esittää uimman tilannekuvan
- `authRefresh()`: päivittää nykyisen tilin tilannekuvan ja ilmoittaa asiasta samalta lähteeltä oleville välilehdille
- `setBroadcast(name)`: ottaa käyttöön tai poistaa `BroadcastChannel`-perusteiset välilehtien väliset pätevyyden menetyksen ilmoitukset
- `use(...plugin_li)`: rekisteröi tai korvaa laajennuksen sen ID:n perusteella ja palauttaa siivustoiminnon, joka poistaa vain tämän rekisteröinnin
- `pluginLi()` / `onPlugin(fn)`: lukee tai tilaa tällä hetkellä rekisteröidyt laajennukset
- `sessionNew(onState?)`: luo täysin eristetyn istunnon ja laajennusrekisteröinnin instanssin, tarkoitettu esittely- ja moni-instanssikäyttöön

## Protokollavakiot

Kaikki tilakoodit, tilanumerot ja taulukkojen indeksivakiot tuodaan yhtenäisesti moduulista `./ui/user/_.js`; viestintä perustuu puhtaisiin taulukkotupluihin, objekti-rajapintoja ei käytetä:

- Tulokset ja tilat: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Tilat ja laajennusnumerot: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Laajennustyypit: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Tilin rivin indeksit: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
