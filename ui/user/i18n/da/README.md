# Loginstatus og pluginregistrering

`user` er en grænsefladeløs, stiltom scriptsinfrastruktur, som [Auth](../Auth/) og de udskiftelige loginkomponenter ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) bruger til fælles kontostatus, tværfaneudsendelser og protokolkonstanter.

## Global status og sessionsgrænseflade

- `USER_ID`: ID for den aktuelle loggede bruger; `0`, hvis der ikke er logget ind
- `USER`: Række med oplysninger om den aktuelle bruger `[uid, name, state, via, account?, avatar?]`; `null`, hvis der ikke er logget ind
- `USER_LI`: Øjebliksbillede af den lokale kontoliste
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Binder backendgrænsefladen til konti
- `onAuth(renderUser, showError?)`: Abonnerer på ændringer i kontoen; det første abonnement udløser straks en forespørgsel og gengiver det seneste øjebliksbillede
- `authRefresh()`: Opdaterer det aktuelle konto-øjebliksbillede og giver besked til faner i samme oprindelsesdomæne
- `setBroadcast(name)`: Aktiverer eller deaktiverer `BroadcastChannel`-meddelelser om ugyldiggørelse på tværs af faner
- `use(...plugin_li)`: Registrerer eller udskifter plugins efter plugin-ID; returnerer en oprydningsfunktion, der kun annullerer den pågældende registrering
- `pluginLi()` / `onPlugin(fn)`: Læser eller abonnerer på listen over de aktuelt registrerede plugins
- `sessionNew(onState?)`: Opretter en fuldstændig isoleret session og en separat pluginregistreringsinstans til demonstrationer og flerinstantsscenarier

## Protokolkonstanter

Alle statuskoder, modusnumre og arrayindekskonstanter importeres samlet fra `./ui/user/_.js`. Kommunikationen foregår udelukkende via rene arraytupler, ingen objektergrænseflader:

- Resultater og status: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Modeller og pluginnumre: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Plugintyper: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indekser for kontolinjer: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
