# Starea de autentificare și înregistrarea pluginurilor

`user` este o infrastructură pură de script, fără interfață și fără stiluri, care permite [Auth](../Auth/) și componentelor de autentificare detașabile ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) să partajeze starea contului, să difuzeze mesaje între tab-uri și să folosească constantele de protocol.

## Stare globală și interfețe de sesiune

- `USER_ID`: ID-ul utilizatorului autentificat curent; este `0` în absența unei autentificări.
- `USER`: tablou cu datele utilizatorului curent `[uid, name, state, via, account?, avatar?]`; este `null` în absența unei autentificări.
- `USER_LI`: instantanee a listei de conturi locale.
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: leagă interfața backend pentru conturi.
- `onAuth(renderUser, showError?)`: abonează la modificările contului; la prima abonare declanșează imediat o interogare și redă cel mai recent snapshot.
- `authRefresh()`: reîmprospătează instantaneul contului curent și notifică tab-urile din aceeași origine.
- `setBroadcast(name)`: activează sau dezactivează notificările de invalidare între tab-uri prin `BroadcastChannel`.
- `use(...plugin_li)`: înregistrează sau înlocuiește un plugin după ID; returnează o funcție de curățare care anulează doar înregistrarea curentă.
- `pluginLi()` / `onPlugin(fn)`: citește sau abonează la lista de pluginuri înregistrate în prezent.
- `sessionNew(onState?)`: creează o sesiune complet izolată și o instanță de înregistrare a pluginurilor, destinată demonstrațiilor și scenariilor cu instanțe multiple.

## Constante de protocol

Toate constantele pentru coduri de stare, numere de mod și indici de tablou se importă central din `./ui/user/_.js`; comunicarea se face exclusiv prin tupluri de tablouri, fără interfețe bazate pe obiecte:

- Rezultate și stări: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Moduri și numere de plugin: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Tipuri de plugin: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Indici pentru rândul de cont: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
