# Kiungo cha Usimamizi wa Akaunti Nyingi

Kiungo huru cha orodha ya akaunti na kubadilishana akaunti linalolenga [Auth](../Auth/); ikiwa hakisajiliwi, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) na [Scroll](../Scroll/) hazitapakuliwa.

## Matumizi

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Kigezo cha hiari `renderAvatar(dom, avatar)` kinaweza kutumika kubinafsisha uchoraji wa picha ya wasifu; ikiwa kikitajihuziwa, [Avatar](../Avatar/) hutumiwa kwa sasi.
- Kitendo cha kuingia tena kwa akaunti zilizotoka katika orodha huamuliwa kiotomatiki na njia zilizosajiliwa sasa na vifungo vya upande wa tatu.
- Ikiwa kiungo hiki hakisajiliwi, `Auth` huenda moja kwa moja kwenye fomu ya kuingia bila kuonyesha orodha ya akaunti wala kitufe cha kurudi kwenye orodha.
