# Stav přihlášení a registrace pluginů

`user` je čistě skriptová, bezobrazová a neformátovaná infrastrukturní vrstva, která slouží k sdílení stavu účtu, mezioknového vysílání a konstant protokolu mezi [Auth](../Auth/) a jednotlivými odstravitelnými přihlašovacími komponentami ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)).

## Globální stav a rozhraní relace

- `USER_ID`: ID aktuálně přihlášeného uživatele; při nepřihlášení je hodnota `0`
- `USER`: pole s aktuálním řádkem uživatele `[uid, name, state, via, account?, avatar?]`; při nepřihlášení je hodnota `null`
- `USER_LI`: snímek seznamu místních účtů
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: propojení s backendovým rozhraním pro účty
- `onAuth(renderUser, showError?)`: odběr změn stavu účtu; při prvním odběru se okamžitě spustí dotaz a přehraje se nejnovější snímek
- `authRefresh()`: obnoví snímek aktuálního účtu a upozorní karty ze stejného původu
- `setBroadcast(name)`: zapnutí nebo vypnutí oznámení o neplatnosti přes `BroadcastChannel` mezi kartami
- `use(...plugin_li)`: zaregistruje nebo nahradí plugin podle jeho ID; vrátí čistící funkci, která odregistruje pouze tuto konkrétní registraci
- `pluginLi()` / `onPlugin(fn)`: načte nebo odebírá seznam aktuálně registrovaných pluginů
- `sessionNew(onState?)`: vytvoří zcela izolovanou relaci a instanci registrace pluginů, určenou pro ukázky a scénáře s více instancemi

## Konstanty protokolu

Všechny konstanty stavových kódů, čísel režimů a indexů polí se importují jednotně z `./ui/user/_.js`; komunikace probíhá výhradně pomocí polí a n-tic, bez objektových rozhraní:

- Výsledky a stavy: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Režimy a čísla pluginů: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Druhy pluginů: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Indexy řádků účtu: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
