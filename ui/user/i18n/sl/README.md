# Stanje prijave in registracija vtičnikov

`user` je čisti skriptni temelj brez uporabniškega vmesnika in oblikovanja, ki ga [Auth](../Auth/) in različni vtičljivi komponente za prijavo ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) uporabljajo za skupno stanje računa, medzaviško oddajanje in protokolske konstante.

## Globalno stanje in vmesnik seje

- `USER_ID`: ID trenutno prijavljenega uporabnika; če ni prijavljenega uporabnika, znaša `0`
- `USER`: polje s podatki o trenutnem uporabniku `[uid, name, state, via, account?, avatar?]`; če ni prijavljenega uporabnika, je `null`
- `USER_LI`: trenuten posnetek seznama lokalnih računov
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: poveže zaledni vmesnik za račune
- `onAuth(renderUser, showError?)`: Se naročite na spremembe računa; ob prvem naročilu se takoj sproži poizvedba in predvajanje najnovejšega posnetka stanja
- `authRefresh()`: Osveži trenutni posnetek stanja računa in obvesti zavihke iste izvorne politike
- `setBroadcast(name)`: Omogoči ali onemogoči obvestila o neveljavnosti med zavihki prek `BroadcastChannel`
- `use(...plugin_li)`: Registrira ali zamenja vtičnik po njegovem ID-jeu; vrne funkcijo za čiščenje, ki odjavi samo to registracijo
- `pluginLi()` / `onPlugin(fn)`: Prebere ali se naroči na seznam trenutno registriranih vtičnikov
- `sessionNew(onState?)`: Ustvari popolnoma izolirano sejo in instanco registracije vtičnikov, namenjeno demonstracijskim in večinstančnim scenarijem

## Konstante protokola

Vse konstante kod stanj, številk načinov in indeksov nizov se uvozi izključno iz `./ui/user/_.js`; komunikacija temelji na nizu tuple, brez objektnih vmesnikov:

- Rezultati in stanja: `NOT_REGISTERED`（-1）, `REJECTED`（0）, `ACCEPTED`（1）, `EXITED`（0）, `SIGNIN`（1）, `CURRENT`（2）
- Načini in številke vtičnikov: `EMAIL`（1）, `SIGNUP`（2）, `RESET`（3）, `SMS`（4）, `PHONE`（5）, `PROVIDER`（6）, `MANAGE`（7）, `ACCOUNT`（8）
- Tipi vtičnikov: `PLUG_CHANNEL`（1）, `PLUG_OAUTH`（2）, `PLUG_ACCOUNT`（3）
- Indeksi vrstic računa: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
