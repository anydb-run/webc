# Pêveka têketina bi destûra aliyê sêyem

Pêveka serbixwe ya têketina hesabên aliyê sêyem ji bo [Auth](../Auth/) e; li gorî pêdiviyê paşveçûna destûrê û lîsteya platforman vedixumîne, û dema forma têketinê tê vekirin, [DropBar](../DropBar/) bi awayekî dînamîk bar dike。

## Bikaranîn

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametreyan li gorî cihê wan dişînin: `(authorize, provider_li)`。
- Fermea her hêmanê wiha ye: `[navê nîşandanê, navê classê CSS, hejmarê ID-ya platformê]`; divê ID ji `1` heta `8` dûr be。
- `provider_li.js` bi xweber neh platformên gelemperî û şêweyên wêneyên têkildar dihewîne; dema platformên xweser diafirînin, dikarin vê pelê neynixin。
