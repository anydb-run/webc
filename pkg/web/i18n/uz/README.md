# @webc.site/web

Brauzer native DOM uchun minimal operatsiyalar primitivlari kutubxonasi; virtual DOM va runtime shablon tahlili qiymati yo'q.

Barcha interfeyslar [Lynx](https://lynxjs.org/) build rejimida [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) tomonidan ekvivalent [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) tugun primitivlariga avtomatik moslashtiriladi.

## Ishlatish

Namuna [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) dan:

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Click orqali nusxalash amaliyoti bilan holat panelini o'rnatish va unmount funksiyasini qaytarish
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Interfeyslar

### Tugun yaratish

Quyidagi funksiya mos belgi elementini yaratadi va bo'sh bo'lmagan `cls` berilganda `className` ni belgilaydi:

- `$new(tag, cls)`: Ixtiyoriy belgi nomi bo'yicha element yaratish
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: Ommalar semantik tugunlarini yaratish
- `$scroll(cls)`: Scroll konteyner elementini yaratish
- `$root()`: `document.body` ni qaytaradi

### Tugunlar bilan ishlash

- `$txt(el, text)`: `textContent` ni belgilash; `null` yoki `undefined` berilganda bo'sh satrga o'tkazish
- `$cls(el, cls)`: Element `className` ni almashtirish
- `$attr(el, key, val)`: Xususiyat qiymatini yozish; `val` `true` bo'lsa bo'sh xususiyat yoziladi, `false`, `null` yoki `undefined` bo'lsa xususiyat olib tashlanadi
- `$style(el, style_obj)`: Inline uslub satrini yoki uslub obyektini to'g'ridan-to'g'ri birlashtirishni qo'llab-quvvatlaydi
- `$add(parent, ...child_li)`: Oxiriga o'g'il tugunlarni partlay qo'shish
- `$ins(parent, child, ref)`: `ref` tugunidan oldin o'g'il tugunini joylashtirish (`ref` berilmaganida oxiriga qo'shiladi)
- `$rm(parent, child)`: Ota tugundan ko'rsatilgan o'g'il tugunini olib tashlash

### Voqea kuzatuvlari

- `$on(el, evt, fn)`: Voqea kuzatuvini bog'lash va unbind funksiyasini qaytaradi; platformalararo birlikka erishish uchun `tap` voqea nomi avtomatik brauzer `click` ga moslashtiriladi
- `$esc(fn)`：`document.body` da `keyup` voqeasida `Escape` tugmasini kuzatadi; agar hozirgi fokus `INPUT` yoki `TEXTAREA` ichida bo‘lsa, avval fokus o‘tkaziladi, aks holda `fn()` chaqiriladi va bog‘lanishni uzish funksiyasi qaytariladi

### css va cssLoad

`@webc.site/web/css.js` dan import qiling; u mustaqil paketlashda va onlayn URL orqali import qilingan komponentlar tomonidan uslublar avtomatik ulanib, takrorlanishining oldi olinishida ishlatiladi:

- `css(txt, root = document)`：matn mazmuni asosida `root` ichidagi takrorlanuvchilarni yo‘qotadi; avval `CSSStyleSheet` va `adoptedStyleSheets` orqali yuborishga urinadi, qo‘llab-quvvatlanmasa `<style>` tuguniga yozishga o‘tadi
- `cssLoad(url, doc = document)`：standartlashtirilgan URL bo‘yicha takrorlanishlarni olib tashlab, `document.head` ga `<link rel="stylesheet">` qo‘shadi

### clipWrite

`@webc.site/web/clip.js` dan import qilib, brauzerning `navigator.clipboard.writeText(text)` metodini chaqirib matnni yozing.

### scrollBind

`@webc.site/web/scroll.js` dan import qilish:

- `scrollBind(root, view, inner, bar, si, is_h = false)` — `view` va `inner` elementlariga `bar` / `si` virtual o‘zgaruvchan rulka va siljitgichini bog‘laydi, `ResizeObserver` hamda mikrotopshiriqlar orqali o‘lchamlarni avtomatik sinxronlashtiradi, `[sync, unmount]` boshqaruv tupligini qaytaradi.
