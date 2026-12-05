# Ukanda mwepesi wa ujumbe uliopangwa (unawezesha hali za kawaida na za hitilafu)

Huongeza ukanda wa ujumbe uliopangwa katika kona ya juu ya kulia ya skrini; unaweza kufungwa kwa mkono au kutoweka kiotomatiki, na unalingana na Web na Lynx.

## Mfano wa matumizi

```js
import { toast, toastErr } from './Toast/_.js'

toast('Mabadiliko yamehifadhiwa', 3)
toastErr('Ombi la mtandao limekushindwa')
```

## Vigezo na uaguzi

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：Huonyesha ukanda wa ujumbe na kurudisha utendaji wa `close()`; wakati `timeout_s = 0`, hakufungwi kiotomatiki
- `toastErr(msg_or_render, timeout_s = 5, dom)`：Huonyesha ukanda wa ujumbe wa mtindo wa hitilafu rangi nyekundu
- Uaguzi wa chaguo-msingi ni sawa na `toast`
