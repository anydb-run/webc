# Innloggingsstatus og pluginregistrering

`user` er ein ren skriptinfrastruktur utan brukargrensesnitt eller stil, og blir delt mellom [Auth](../Auth/) og dei ulike plugbare innloggingskomponentane ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) for å dele kontostatus, sende meldingar på tvers av faner og handtere protokollkonstantar.

## Global status og sesjonsgrensesnitt

- `USER_ID`: ID-en til den pålogga brukaren, `0` dersom ingen er pålogga
- `USER`: Rekkje med brukerdata `[uid, name, state, via, account?, avatar?]`, `null` dersom ingen er pålogga
- `USER_LI`: Augneblinksbilete av kontolista på denne maskina
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Bind backend-grensesnittet for kontoar
- `onAuth(renderUser, showError?)`: Abonner på endringar i kontoen. Det første abonnementet utløyser straks ei oppslagshending og spelar av det nyaste augneblinksbiletet.
- `authRefresh()`: Oppdater det noverande kontoaugneblinksbiletet og varsle faner i same opphav.
- `setBroadcast(name)`: Slå på eller av `BroadcastChannel`-varslingar om ugyldigheit på tvers av faner.
- `use(...plugin_li)`: Registrer eller erstatt ein plugin etter plugin-ID. Returnerer ein oppryddingsfunksjon som berre avregistrerer den aktuelle pluginen.
- `pluginLi()` / `onPlugin(fn)`: Les eller abonner på lista over noverande registrerte pluginar.
- `sessionNew(onState?)`: Opprett ein fullstendig isolert sesjon og ein eigen pluginregistreringsinstans, til bruk i demonstrasjonar og fleireinstans-scenario.

## Protokollkonstantar

Alle konstantar for statuskodar, modusnummer og indeksar i rekker blir importerte frå `./ui/user/_.js`. Kommunikasjonen skjer utelukkande med rekkjetuplar, utan objektskjema:

- Resultat og status: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Modus- og pluginnummer: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugintypar: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indeksar i kontorekker: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
