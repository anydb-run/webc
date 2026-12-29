# Plwgin rheoli sawl cyfrif

Plwgin annibynnol ar gyfer rhestr cyfrifon a thransnewid cyfrifon sy'n gwasanaethu [Auth](../Auth/); pan nad yw'r plwgin hwn wedi'i gofrestru, ni lwythir [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) na [Scroll](../Scroll/).

## Defnydd

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Gellir defnyddio'r paramedr dewisol `renderAvatar(dom, avatar)` i addasu sut y caiff avatar eu harddangos; os caiff ei heithrio, defnyddir [Avatar](../Avatar/) yn ddiofyn.
- Mae'r weithred ail-mewngofnodi ar gyfer cyfrifon sydd wedi cilio yn y rhestr yn cael ei phenderfynu'n ddeinamig gan y sianel sydd wedi'i chofrestru ar hyn o bryd a phlwginau trydydd parti.
- Pan nad yw'r plwgin hwn wedi'i gofrestru, mae `Auth` yn mynd yn syth i'r ffurflen mewngofnodi heb ddangos rhestr y cyfrifon na'r botwm dychwelyd i'r rhestr.
