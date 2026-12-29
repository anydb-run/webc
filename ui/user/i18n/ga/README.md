# Stádas logála agus cládhaíocht plugáin

Is bunstruchtúr script glan é `user` (gan aon chomhéadain ná stíl) a roinneann stádas cuntas, breachnú tras-chlaisíní agus tairisigh comhaontaithe le [Auth](../Auth/) agus le gach comhpháirt logála plugálaigh ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)).

## Stádas glóbacha agus interfhéis ghnáthais

- `USER_ID`: ID an úsáideora logáilte faoi láthair, `0` nuair nach bhfuil logáil isteach
- `USER`: eagar thrá úsáideora faoi láthair `[uid, name, state, via, account?, avatar?]`, `null` nuair nach bhfuil logáil isteach
- `USER_LI`: snapshot de liosta chuntas áitiúil
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: ceanglaíonn interfhéiseanna cúlra cuntas
- `onAuth(renderUser, showError?)`: cláraíonn athruithe cuntas; ar an gcéad chlárú, cuireann sé cuardach i gcrích láithreach agus athsheinseann an snapshot is déanaí
- `authRefresh()`: nuashonraíonn snapshot an chuntais faoi láthair agus fógraíonn do chlaisíní comhfhoinseacha
- `setBroadcast(name)`: cheadaíonn nó dhúnann fógraíonacha neamhshiombail tras-chlaisíní `BroadcastChannel`
- `use(...plugin_li)`: cláraíonn nó athshocraíonn plugáin de réir a ID; tugann sé feidhm aonaithe a dhísheolú an clárú ar leith seo amháin
- `pluginLi()` / `onPlugin(fn)`: léigh nó cláraíonn an liosta chláraithe de phlugaigh faoi láthair
- `sessionNew(onState?)`: cruthaíonn sé sampla ghnátha is clárú plugáin atá go hiomlán scartha, le haghaidh taispeántais agus cásanna il-shampla

## Tairisigh comhaontaithe

Importáiltear gach cód stádais, uimhir mhóide agus tairiseach innéacs eagair go hiomlán ó `./ui/user/_.js`; ag baint úsáide as comharthaíocht éideanna eagair glana, gan aon interfhéis oibeach:

- Torthaí agus stádais: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Uimhreacha mód agus plugáin: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Cineálacha plugáin: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Innéacsanna thrá cuntas: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
