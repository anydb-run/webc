# Innskráningarástand og skráning viðbóta

`user` er hreint skriptgrunnur án viðmóts eða sniðmáta, sem [Auth](../Auth/) og ýmsar tengjanlegar innskráningareiningar ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) geta deilt reikningsástandi, boðgönum milli flipa og samskiptareglustöðlum.

## Almennt ástand og sessaviðmót

- `USER_ID`: Auðkenni núverandi innskráða notanda, er `0` þegar enginn er innskráður
- `USER`: Fylki núverandi notanda `[uid, name, state, via, account?, avatar?]`, er `null` þegar enginn er innskráður
- `USER_LI`: Myndataka af staðbundnum reikningalista
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Bindur viðmót reikningsbakhliðarinnar
- `onAuth(renderUser, showError?)`: Áskrifist að breytingum á reikningi; fyrsta áskriftin kallar samstundis inn upplýsingar og endurspelar nýjustu myndatöku
- `authRefresh()`: Endurnýjar myndtöku núverandi reiknings og tilkynnir flipum á sama upprunastað
- `setBroadcast(name)`: Virkjar eða slökkvar á `BroadcastChannel`-tilkynningum um ógildingu milli flipa
- `use(...plugin_li)`: Skráir eða skiptir út viðbót eftir auðkenni hennar og skilar hreinsifalli sem afturkallar aðeins þá skráningu
- `pluginLi()` / `onPlugin(fn)`: Les eða áskrifist að núverandi lista yfir skráðar viðbætur
- `sessionNew(onState?)`: Býr til alveg aðskilinn sess og skráningarumhverfi viðbóta fyrir sýningar og notkun með mörgum innsætum

## Samskiptareglustöðlar

Allir stöðukóðar, hamanúmer og fylkivísar eru innfluttir úr `./ui/user/_.js`. Notað er eingöngu samskipti með hreinum fylkjaupptökum, án hlutviðmóta:

- Niðurstöður og ástand: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Hamanúmer og viðbótarnúmer: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Gerðir viðbóta: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Vísar í reikningsrétta: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
