# Plugin de gestionare a mai multor conturi

Plugin independent de listare și comutare a conturilor, pentru modulul [Auth](../Auth/). Dacă nu este înregistrat, nu încarcă [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) sau [Scroll](../Scroll/).

## Utilizare

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Parametrul opțional `renderAvatar(dom, avatar)` permite renderizarea personalizată a avatarului; dacă este omis, se folosește implicit [Avatar](../Avatar/).
- Acțiunea de reconectare pentru conturile deconectate din listă este determinată dinamic de canalurile și pluginurile terțe înregistrate în prezent.
- Dacă acest plugin nu este înregistrat, `Auth` trece direct la formularul de logare, fără a afișa lista de conturi și butonul de revenire la listă.
