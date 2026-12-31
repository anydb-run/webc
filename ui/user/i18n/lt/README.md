# Prisijungimo būsena ir papildinių registracija

`user` yra grafinės sąsajos ir stiliaus neturinti, tik skriptais grindžiama infrastruktūra, skirta [Auth](../Auth/) ir prijungiamiems prisijungimo komponentams ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) bendrai naudoti paskyros būseną, skelbti informaciją tarp skirtukų ir pasitelkti protokolines konstantas.

## Bendroji būsena ir sesijos sąsajos

- `USER_ID`: dabartinio prisijungusio naudotojo ID; kai naudotojas neprisijungęs, reikšmė yra `0`
- `USER`: dabartinio naudotojo eilutės masyvas `[uid, name, state, via, account?, avatar?]`; kai naudotojas neprisijungęs, reikšmė yra `null`
- `USER_LI`: vietinės paskyrų sąrašo akimirksnio kopija
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: paskyros susiejimo su galine sistema sąsaja
- `onAuth(renderUser, showError?)`: prenumerata paskyros pokyčiams; pirmojoje prenumeratoje iškart atliekama užklausa ir grąžinamas naujausias akimirksnio kopijos turinys
- `authRefresh()`: atnaujina dabartinės paskyros akimirksnio kopiją ir praneša to paties šaltinio skirtukams
- `setBroadcast(name)`: įjungia arba išjungia `BroadcastChannel` pranešimus apie paskyros galiojimo pasibaigimą tarp skirtukų
- `use(...plugin_li)`: registruoja arba pakeičia papildinį pagal jo ID; grąžina valymo funkciją, kuri pašalina tik šios registracijos pridėtą papildinį
- `pluginLi()` / `onPlugin(fn)`: skaito arba prenumeruoja dabar užregistruotų papildinių sąrašą
- `sessionNew(onState?)`: sukuria visiškai izoliuotą sesiją ir papildinių registracijos instanciją, skirtą demonstracijoms bei kelių instancijų scenarijams

## Protokolo konstantos

Visos būsenos kodų, režimų numerių ir masyvų indeksų konstantos importuojamos iš `./ui/user/_.js`; naudojama tik masyvų tuple komunikacija, be objektų sąsajų:

- Rezultatai ir būsenos: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Režimai ir papildinių numeriai: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Papildinių tipai: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Paskyros eilutės indeksai: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
