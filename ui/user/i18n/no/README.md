# Innloggingsstatus og pluginregistrering

`user` er en rent skriptbasert infrastruktur uten grensesnitt eller stiling, delt av [Auth](../Auth/) og de ulike plugbare innloggingskomponentene ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) for felles kontostatus, kringkasting mellom faner og protokollkonstanter.

## Global status og øktgrensesnitt

- `USER_ID`: ID for den påloggede brukeren, `0` når ikke pålogget
- `USER`: Brukerlinjen som tabell `[uid, name, state, via, account?, avatar?]`, `null` når ikke pålogget
- `USER_LI`: Et øyeblikksbilde av den lokale kontolista
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Knytter inn konto-backend-grensesnittet
- `onAuth(renderUser, showError?)`: Abonnere på kontoendringer; ved første abonnement utløses umiddelbart en spørring og det nyeste øyeblikksbildet spilles av
- `authRefresh()`: Oppdaterer det nåværende konto-øyeblikksbildet og varsler faner i samme opphav
- `setBroadcast(name)`: Aktiverer eller deaktiverer `BroadcastChannel`-varsling om ugyldiggjøring på tvers av faner
- `use(...plugin_li)`: Registrerer eller erstatter en plugin basert på plugin-ID; returnerer en opprydningsfunksjon som kun avregistrerer den aktuelle registreringen
- `pluginLi()` / `onPlugin(fn)`: Lese eller abonnere på listen over for øyeblikket registrerte plugins
- `sessionNew(onState?)`: Oppretter en fullstendig isolert økt og pluginregistreringsinstans for demonstrasjon og multiinstans-scenarier

## Protokollkonstanter

Alle konstanter for statuskoder, modusnumre og tabellindekser importeres samlet fra `./ui/user/_.js`. Kommunikasjon basert utelukkende på re

- Resultater og status: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Mønstre og pluginnumre: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugin-typer: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indeks for kontolinjer: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
