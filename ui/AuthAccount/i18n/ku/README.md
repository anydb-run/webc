# Pêveka rêvebirina çend hesab

Pêveke serbixwe ya lîsteya hesab û guhertina hesabê ji bo [Auth](../Auth/); dema neyê qeydkirin, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) û [Scroll](../Scroll/) nayên barkirin.

## Bikaranîn

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Parametreya bijare `renderAvatar(dom, avatar)` ji bo xwezkirina renderkirina wêneyê hesabê; dema neyê diyarkirin, bi awayê bingehîn [Avatar](../Avatar/) tê bikaranîn.
- Kirdara vegera têketinê ji bo hesabên derketî yên di lîsteyê de, bi awayekî dînamîk ji aliyê kanalên qeydkirî yên niha û pêvekên aliyê sêyem ve tê diyarkirin.
- Dema ku ev pêvek neyê qeydkirin, `Auth` rasterast diçe forma têketinê; ne lîsteya hesab û ne jî bişkojka vegera lîsteyê nîşan nadin.
