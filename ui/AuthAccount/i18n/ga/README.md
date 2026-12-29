# Plagán bainistíochta cuntais iolraigh

Plagán neamhspleách chun cuntais a liostáil agus a mhalartú le haghaidh [Auth](../Auth/); nuair nach bhfuil cláraithe, ní luchtófar [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ná [Scroll](../Scroll/).

## Úsáid

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Paraiméadar roghnacha `renderAvatar(dom, avatar)` le haghaidh an chomhéaba a shaincheapadh; nuair a chuirtear deithil, úsáidtear [Avatar](../Avatar/) mar réamhshoc.
- Socraítear gníomh logála isteach arís do chuntais a d'fhág an liosta go dinimiciúil, de réir na gcanáil agus de na mpluginne triú páirtí atá cláraithe faoi láthair.
- Nuair nach bhfuil an plagán seo cláraithe, rachaidh `Auth` go díreach chuig an bhfoirm logála, gan liosta cuntais ná cnaipe ar ais chuig an liosta a thaispeáint.
