# Dodatak za upravljanje više računa

Samostalan dodatak za popis i prebacivanje računa namijenjen komponenti [Auth](../Auth/). Ako nije registriran, ne učitavaju se [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) i [Scroll](../Scroll/).

## Upotreba

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Opcioni parametar `renderAvatar(dom, avatar)` omogućuje prilagodbu prikaza avatara; ako se izostavi, zadanom se koristi [Avatar](../Avatar/).
- Radnju ponovne prijave za račune koji su već odjavljeni u popisu dinamički određuju trenutačno registrirani kanali i dodaci trećih strana.
- Ako ovaj dodatak nije registriran, `Auth` izravno otvara obrazac za prijavu te ne prikazuje popis računa ni gumb za povratak na popis.
