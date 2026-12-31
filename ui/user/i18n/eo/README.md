# Ĝisiga stato kaj plugiton-registrado

`user` estas pura skripta infrastrukturo sen interfaco kaj sen stilo, provata por [Auth](../Auth/) kaj la en-ekŝoveblaj ĝisigaj komponentoj ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) por kompartigi kontan staton, interfankaĵan dissendadon kaj protokolajn konstantojn.

## Globala stato kaj seanca interfaco

- `USER_ID`: ID de la nune ĝisigita uzanto; `0` se ne ĝisigita
- `USER`: nuna uzanto-linia masivo `[uid, name, state, via, account?, avatar?]`; `null` se ne ĝisigita
- `USER_LI`: snapŝuto de la loka konto-listo
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: kunligas la konto-dorservan interfakon
- `onAuth(renderUser, showError?)`: abonas kontajn ŝanĝojn; la unua abono tuj ekigas kunserĉon kaj riproduktas la plej novan snapŝuton
- `authRefresh()`: ĝisdatigas la nunan konto-snapŝuton kaj sciigas samfontajn fankaĵojn
- `setBroadcast(name)`: aktivigas aŭ malaktivigas la `BroadcastChannel`-interfankaĵan invalidigo-sciigon
- `use(...plugin_li)`: registras aŭ anstataŭas pluginton laŭ ĝia ID kaj revenigas purigan funkcion, kiu nuligas nur tiun partikulan registradon
- `pluginLi()` / `onPlugin(fn)`: legas aŭ abonas la nunan registritan plugiton-liston
- `sessionNew(onState?)`: kreas tute izolitan seancan kaj plugiton-registran ekzemplon, por demoj kaj multekzemplaj scenaroj

## Protokolaj konstantoj

Ĉiuj statokodoj, reĝimoj kaj masiv-indicoj-konstantoj estas unue enportitaj de `./ui/user/_.js`, per pura masiva tupla komunikado, sen objekta interfaco:

- Rezultoj kaj statoj: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Reĝimoj kaj plugiton-nombroj: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Plugiton-specoj: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Konto-liniaj indicoj: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
