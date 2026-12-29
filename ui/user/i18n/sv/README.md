# Inloggningstillstånd och pluginregistrering

`user` är en gränssnitts- och stilfri skriptinfrastruktur som delas av [Auth](../Auth/) och de pluggbara inloggningskomponenterna ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) för att dela kontostatus, sända meddelanden mellan flikar och tillhandahålla protokollkonstanter.

## Globalt tillstånd och sessionsgränssnitt

- `USER_ID`: ID för den inloggade användaren, `0` när ingen är inloggad
- `USER`: den aktuella användarens data som array `[uid, name, state, via, account?, avatar?]`, `null` när ingen är inloggad
- `USER_LI`: ögonblicksbild av den lokala kontolistan
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: binder in kontots backend-gränssnitt
- `onAuth(renderUser, showError?)`: prenumererar på kontoförändringar; vid första prenumerationen utlöser den omedelbart en förfrågan och spelar upp den senaste ögonblicksbilden
- `authRefresh()`: uppdaterar den aktuella kontoögonblicksbilden och underrättar flikar i samma ursprung
- `setBroadcast(name)`: aktiverar eller inaktiverar `BroadcastChannel`-ogiltigförklaringar mellan flikar
- `use(...plugin_li)`: registrerar eller byter ut en plugin efter plugin-ID; returnerar en städfunktion som endast avregistrerar sitt eget anrop
- `pluginLi()` / `onPlugin(fn)`: läser eller prenumererar på listan över registrerade plugins
- `sessionNew(onState?)`: skapar en helt isolerad session och en separat pluginregistreringsinstans, avsedd för demonstrationer och scenarier med flera instanser

## Protokollkonstanter

Alla statuskoder, modusnummer och arrayindexkonstanter importeras enhetligt från `./ui/user/_.js`, med kommunikation enbart via arraytupler, utan objektgränssnitt:

- Resultat och status: `NOT_REGISTERED`(-1), `REJECTED`(0), `ACCEPTED`(1), `EXITED`(0), `SIGNIN`(1), `CURRENT`(2)
- Läge och pluginnummer: `EMAIL`(1), `SIGNUP`(2), `RESET`(3), `SMS`(4), `PHONE`(5), `PROVIDER`(6), `MANAGE`(7), `ACCOUNT`(8)
- Plugin-typer: `PLUG_CHANNEL`(1), `PLUG_OAUTH`(2), `PLUG_ACCOUNT`(3)
- Kontoradens index: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
