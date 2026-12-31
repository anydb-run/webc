# Plug-in riaghdaidh ioma-chunntas

Plug-in neo-eisimeileach de liosta chunntas agus eadar-ghluasad airson [Auth](../Auth/); nuair nach eil clàraichte, cha luchdaich e [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) no [Scroll](../Scroll/).

## Cleachdadh

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Is e paramadair roghnach a th' ann an `renderAvatar(dom, avatar)` gus rendering nan portraidhean a chuingealaich; nuair a thathar ga fhàgail a-mach, thathar a' cleachdadh [Avatar](../Avatar/) mar àbhaist.
- Tha gnìomh ath-logadh a-steach airson cunntasan air an logadh a-mach sa liosta air a dhearbhadh gu dinimigeach le sianalan a chaidh a chlàradh an-dràsta agus le plug-innean treas-phàrtaidh.
- Nuair nach eil am plug-in seo clàraichte, thèid `Auth` gu dìreach chun fhoirm logaidh a-steach, gun liosta chunntas no putan tilleadh chun na liosta a shealltainn.
