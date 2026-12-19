# Nuair a bhios RPC a' feumachd logadh a-steach, fosgail am bogsa-logaidh a-steach gu fèin-obrachail

Rith `webc add Auth.hix` gus [Auth](https://webc.site/zh/ui/Auth) agus an t-eadar-aghaidh RPC a stàladh. Nuair a tha [init(url) à api](https://webc.site/zh/ui/api) air a ghairm air feadh an làraich, chan eil ach ri riaghladh cunntais a thòiseachadh agus modh logaidh a-steach a thaghadh; chan eil feum air am pop-up a cheangal a-rithist.

## Ceangal fa leth

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Luach air ais bho eadar-aghaidh a' chunntais

Cleachdaidh an t-eadar-aghaidh [eadar-aghaidh cunntais Auth](https://webc.site/zh/ui/Auth) gu dìreach. Nuair a thèid RPC a cheangal, seo na toraidhean a gheibhear às dèidh gach gnìomh soirbheachail.

- `accountLi()` a' tilleadh array air a dhèanamh de `[uid, name, state, method, account?, avatar?]`; ma tha an liosta falamh, tilleadh `[]`. Airson cunntasan treas-phàrtaidh, 's e ID na h-àrd-ùrlair a th' ann an `method`, agus thionndaidhear ainm na h-àrd-ùrlair leis an t-eadar-aghaidh roimhe. 'S e seòladh avatar a th' ann an `avatar` roghnach.
- `loginEmail(email, password)` agus `switchAccount(uid)` a' tilleadh `[uid, name]`. Cleachdar an cruth seo cuideachd airson facal-faire fòn-làimhe, teachdaireachdan teacsa agus logadh a-steach treas-phàrtaidh.
- `signout(uid)`, `signoutAll()` agus `forget(uid)` a' tilleadh `ACCEPTED`（1）。Ma thèid an gnìomh a dhiùltadh, thèid `REJECTED`（0）a thilheadh; aig àm logadh a-steach, ma tha cunntas gun chlàradh, thèid `NOT_REGISTERED`（-1）a thilheadh. Ma thachras mearachd ann an iarrtas, thèid a reubadh sa bhad.

## Uinneag-phop-up logaidh a-steach agus an t-iarrtas tùsail

- `authHix()` ceanglaicheas `authDialog` ri RPC. Airson pasgan-ealain gnàthaichte, gluais `init(dialog)`; thugaidh an dà dhòigh air ais gnìomh-sgaraidh.
- `dialog()` a' tilleadh `[result, close]`. Air logadh-a-steach soirbheachail, gheibhear `[uid, name]` le `await result`; nuair a thèid a dhùnadh, gheibhear `false`. Chan eil `close()` ach a' dùnadh an eadar-aghaidh; cumaidh an logadh a-steach a chaidh a chur a-steach air adhart.
- Nuair a gheibhear `NeedSignin`, roinneaidh iarrtasan co-shìnte aon phasgan-ealain. Cumaidh gach iarrtas a' theip ann an a staid thùsail; às dèidh logadh-a-steach soirbheachail, bidh an lòg-gnìomhachais a' co-dhùnadh an tèid feuchainn a-rithist. Mura h-eil manaidseadh cunntasan air a thòiseachadh, chan eil pasgan-ealain a nochd.
- Nuair a thèil làrach atharrachadh, gluais `offDialog()` gus am pasgan-ealain a dhùnadh agus an ceangal a sgaradh; an uair sin gluais `offEmail()`, `offAccounts()` agus `offRpc()` gus na rèiteachaidhean eile a sgaoileadh.
