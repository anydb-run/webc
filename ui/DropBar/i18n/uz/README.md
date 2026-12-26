# Moslashuvchan ikonkalar tugmalar paneli

`webc add DropBar` komandasini ishga tushiring. Tugmalar paneli bir qatorda dumaloq ikonkalarni ketma-ket ko‘rsatadi. Joy yetishmasa, oxirgi o‘rinda uchburchak tugma ko‘rsatiladi; uni bosganda [DropGrid](https://webc.site/zh/ui/DropGrid) ochiladi. Konteyner kengaytirilgach, ko‘proq tugmalar qayta qatorga joylashadi.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Ko‘proq kirish usullari', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` konteyner, `[callback, ikonka sinfi]` ro‘yxati va tugmalar panelining opsional uslub sinfini qabul qiladi. Ikonka uslublarida, masalan, `.Google > .Ico` qatori qatordagi va paneldagi ikonkalarga birdek ta’sir qiladi.
- `init(title, label_li, aria_li?)` ochiladigan tugmaning ekrani o‘quvchi uchun nomini, panel matnini va opsional ravishda qatordagi tugmalar ekrani o‘quvchisi uchun matnni sozlaydi. Uchinchi argument tashlanib qolsa, panel matni takroran ishlatiladi.
- `unmount()` o‘lcham kuzatuvini uzadi, pop-up qatlamni yopadi va tugmalarni o‘chirib tashlaydi.
