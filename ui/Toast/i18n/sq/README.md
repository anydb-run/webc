# Shirit i lehtë mesazhesh i stivuara (mbështet gjendjet normale dhe të gabimit)

Shfaq në këndin e sipërm të djathtë të ekranit shirita mesazhesh të stivuar që mund të mbyllen manualisht ose të zhduken automatikisht, të përputhshëm me Web dhe Lynx.

## Shembull përdorimi

```js
import { toast, toastErr } from './Toast/_.js'

toast('Ndryshimet u ruajtën', 3)
toastErr('Kërkesa në rrjet dështoi')
```

## Parametrat dhe eksportimi

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：shfaq shiritin e njoftimit dhe kthen funksionin `close()` për ta mbyllur; kur `timeout_s = 0`, ai nuk mbyllet automatikisht
- Shfaq një shirit njoftimi me stil të kuq gabimi
- Eksportimi parazgjedhur është i njëjtë me `toast`
