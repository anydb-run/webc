# Yigʻishtirilgan yengil xabar toast paneli (oddiy va xato holatlarini qoʻllab-quvvatlaydi)

Ekranining yuqori oʻng burchagida yigʻishtirib koʻrsatiladigan, qoʻlda yopish yoki avtomatik yoʻqolish mumkin boʻlgan toast paneli. Web va Lynx bilan mos.

## Ishlatish namuni

```js
import { toast, toastErr } from './Toast/_.js'

toast('Oʻzgarishlar saqlandi', 3)
toastErr('Tarmoq soʻrovi muvaffaqiyatsiz')
```

## Parametrlar va eksport

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: toast panelini koʻrsatadi va `close()` yopish funksiyasini qaytaradi; `timeout_s = 0` boʻlganda avtomatik yopilmaydi
- `toastErr(msg_or_render, timeout_s = 5, dom)`: qizil rangli xato uslubidagi toast panelini koʻrsatadi
- Default eksport `toast` bilan bir xil
