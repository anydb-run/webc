# Vairāku kontu pārvaldības spraudnis

Neatkarīgs kontu saraksta un pārslēgšanas spraudnis, kas paredzēts [Auth](../Auth/). Ja nav reģistrēts, netiek ielādēti [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) un [Scroll](../Scroll/).

## Lietošana

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Opcionālais parametrs `renderAvatar(dom, avatar)` ļauj pielāgot avatara atveidi; ja to izlaiž, pēc noklusējuma tiek izmantots [Avatar](../Avatar/).
- Sarakstā izrakstītā konta atkārtotās pieteikšanās darbību dinamiski nosaka pašlaik reģistrētie kanāli un trešo pušu spraudņi.
- Ja šis spraudnis nav reģistrēts, `Auth` nekavējoties pāriet uz pieteikšanās veidlapu, neuzrādot kontu sarakstu un pogu, ar kuru atgriezties sarakstā.
