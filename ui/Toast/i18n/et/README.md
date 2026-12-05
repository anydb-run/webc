# Kihiline kerge teatiste riba (toetab tavalist ja veaolekut)

Kuvab ekraani paremas ülanurgas teatiste hõljukribasid, mida saab käsitsi sulgeda või mis kaovad automaatselt; ühildub nii Webi kui ka Lynxiga.

## Kasutusnäide

```js
import { toast, toastErr } from './Toast/_.js'

toast('Muudatused salvestatud', 3)
toastErr('Võrgupäring ebaõnnestus')
```

## Parameetrid ja väljastused

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: kuvab teatisteriba ja tagastab sulgemisfunktsiooni `close()`; kui `timeout_s = 0`, ei suletakse riba automaatselt
- `toastErr(msg_or_render, timeout_s = 5, dom)`: kuvab punase vea stiiliga teatisteriba
- Vaikimisi väljastus on sama mis `toast`
