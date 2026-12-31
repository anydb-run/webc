# Plwgin Mewngofnodi Awdurdodedig Trydydd Parti

Plwgin mewngofnodi cyfrif trydydd parti annibynnol ar gyfer [Auth](../Auth/), sy'n mewnosod adweithiau awdurdodi a rhestr platfformau yn ôl angen, ac yn llwytho [DropBar](../DropBar/) yn ddeinamig wrth agor y ffurflen mewngofnodi.

## Defnydd

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Caiff y paramedrau eu pasio yn ôl eu lleoliad: `(authorize, provider_li)`.
- Mae ffurat pob eitem yn `[enw arddangos, enw dosbarth CSS, ID rhifol y platfform]`; rhaid i'r ID osgoi `1` hyd at `8`.
- Mae `provider_li.js` yn cynnwys naw platfform cyffredin a'u steiliau eiconau cyfategol; os ydych yn defnyddio platfformau addasedig, gallwch beidio â mewnforio'r ffeil hon.
