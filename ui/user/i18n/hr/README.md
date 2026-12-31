# Stanje prijave i registracija dodataka

`user` je infrastrukturni skriptni sustav bez sučelja i stilova; služi za dijeljenje stanja računa, međustranično emitiranje i protokolne konstante između [Auth](../Auth/) i raznih priključnih komponenti za prijavu ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)).

## Globalno stanje i sučelje sesije

- `USER_ID`: ID trenutačno prijavljenog korisnika, a ako nije prijavljen vrijednost je `0`
- `USER`: niz podataka o trenutačnom korisniku `[uid, name, state, via, account?, avatar?]`, a ako nije prijavljen vrijednost je `null`
- `USER_LI`: snimak popisa računa na ovom uređaju
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: povezuje sučelje backenda za račune
- `onAuth(renderUser, showError?)`: pretplata na promjene računa; pri prvoj pretplati odmah pokreće upit i ponovno emitira najnoviji snimak
- `authRefresh()`: osvježava trenutačni snimak računa i obavještava kartice iz iste izvorne domene
- `setBroadcast(name)`: uključuje ili isključuje `BroadcastChannel` za međustranična obavijestenja o nevaženju podataka
- `use(...plugin_li)`: registrira ili zamjenjuje dodatak prema ID-ju; vraća funkciju za čišćenje koja poništava samo vlastitu registraciju
- `pluginLi()` / `onPlugin(fn)`: čita ili se pretplaćuje na trenutačni popis registriranih dodataka
- `sessionNew(onState?)`: stvara potpuno izoliranu sesiju i primjerak registracije dodataka, namijenjeno demonstracijama i scenarijima s više instanci

## Protokolarne konstante

Svi kodovi stanja, brojevi načina rada i konstante indeksa nizova uvoze se iz `./ui/user/_.js`; komunikacija se obavlja isključivo putem tuplea od nizova, bez sučelja na bazi objekata:

- Rezultati i stanja: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Načini rada i brojevi dodataka: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Tipovi dodataka: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Indeksi polja računa: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
