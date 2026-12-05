# Yengil ikki tomonlama virtual qatlamli aylantirish paneli konteyneri

Яширин асл скроллбарни кўрсатмай, тўғри ва кўндаланғ йўналишларда сузиб юрадиган тортиладиган ползункларни чизиш, Web ва Lynx `scroll-view` билан мос.

## Foydalanish misoli

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`：tashqi qatlamdagi balandligi yoki kengligi belgilangan host tugun
- `axis`：aylanish yo‘nalishi, `'v'` (vertikal) yoki `'h'` (gorizontal)
- `cls`：qo‘shimcha uslub sinfi nomi
- `[inner, unmount, sync]` ni qaytaradi: kontent konteyneri, yo‘q qilish funksiyasi va o‘lchamni qayta hisoblash funksiyasi
