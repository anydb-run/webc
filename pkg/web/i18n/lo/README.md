# @webc.site/web

ຫ້ອງປະກອບພື້ນຖານສຳລັບການດຳເນີນງານ DOM ໂດຍກົງໃນເບຣາວເຊີ, ບໍ່ມີຄ່າໃຊ້ຈ່າຍຈາກ virtual DOM ແລະ ການວິເຄາະແມ່ແບບໃນຂະນະເຮັດວຽກ.

ທຸກໆໄອເຕີເຟສໃນໂໝດການສ້າງ [Lynx](https://lynxjs.org/) ສາມາດຖືກ [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) ຈັບຄູ່ໂດຍອັດຕະໂນມັດໄປຍັງໂນດພື້ນຖານ [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ທີ່ສອດຄ່ອງກັນ.

## ໃຊ້ງານ

ການສະແດງຕົວຢ່າງມາຈາກ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// ຕິດຕັ້ງແຖບສະຖານະທີ່ມີການກະທຳກົດເພື່ອກັອບປີ້ ແລະ ສົ່ງຄືນຟັງຊັນຖອນການຕິດຕັ້ງ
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

## ສ່ວນຕໍ່ໂຕ

### ສ້າງໂນດ

ຟັງຊັນຕໍ່ໄປນີ້ຈະສ້າງອົງປະກອບແທັກທີ່ກົງກັນ ແລະ ຕັ້ງຄ່າ `className` ເມື່ອມີການສົ່ງຄ່າ `cls` ທີ່ບໍ່ເປັນຄ່າຫວ່າງເຂົ້າມາ:

- $new(tag, cls)：ສ້າງອົງປະກອບຕາມຊື່ແທັກໃດໆ
- $div(cls), $b(cls), $span(cls), $a(cls), $img(cls): ສ້າງໂນດທີ່ໃຊ້ທົ່ວໄປ
- `$scroll(cls)`：ສ້າງອົງປະກອບຖັງເລື່ອນ
- $root()：ກັບຄ່າ `document.body`

### ການດຳເນີນງານ node

- $txt(el, text)：ຕັ້ງຄ່າ `textContent` ເວລາຖ່າຍຄ່າ `null` ຫຼື `undefined` ຈະຕັ້ງເປັນສາຍເຫຼັກຖອມ
- $cls(el, cls)：ແທນ `className` ຂອງ element
- `$attr(el, key, val)`：ຂຽນຄ່າແອທຣິບູດ; ເມື່ອ `val` ເປັນ `true` ຈະຂຽນແອທຣິບູດທີ່ບໍ່ມີຄ່າ, ເມື່ອເປັນ `false`, `null` ຫຼື `undefined` ຈະລຶບແອທຣິບູດອອກ
- `$style(el, style_obj)`：ຮອງຮັບທັງສາຍອັກສອນສະໄຕລ໌ແບບ inline ຫຼື ລວມອັບເຈັກສະໄຕລ໌ໂດຍກົງ
- `$add(parent, ...child_li)`：ເພີ່ມໂນດລູກຫຼາຍໂນດພ້ອມກັນໄປທີ່ທາງທ້າຍ
- `$ins(parent, child, ref)`：ແຊກໂນດລູກຮອງກ່ອນໂນດ `ref` (ຖ້າບໍ່ລະບຸ `ref` ຈະເພີ່ມໄປທີ່ທາງທ້າຍ)
- `$rm(parent, child)`：ລຶບໂນດລູກທີ່ກຳນົດອອກຈາກໂນດແມ່

### ການຟັງເຫດການ

- `$on(el, evt, fn)`：ຜູກການຟັງເຫດການ ແລະ ສົ່ງຄືນຟັງຊັນສຳລັບຕັດການຜູກ; ເພື່ອໃຫ້ສອດຄ່ອງກັນທຸກແພລັດຟອມ, ຊື່ເຫດການ `tap` ຈະຖືກແປງເປັນ `click` ຂອງເບຣົາເຊີໂດຍອັດຕະໂນມັດ
- `$esc(fn)`：ໃນ `document.body` ຕິດຕາມເພດານ `keyup` ຂອງປຸ່ມ `Escape`; ຖ້າຈຸດສຸມປັດຈຸບັນຢູ່ໃນ `INPUT` ຫຼື `TEXTAREA` ຈະດຳເນີນການເສຍຈຸດສຸມກ່ອນ, ຖ້າບໍ່ດັ່ງນັ້ນຈະກະຕຸ້ນ `fn()` ແລະ ສົ່ງຄືນຟັງຊັນຍົກເລີກການຕິດຕາມ

### css ແລະ cssLoad

ນຳເຂົ້າຈາກ `@webc.site/web/css.js`, ເພື່ອໃຫ້ການຈັດພາກແຍກເອກະລາດ ແລະ ອົງປະກອບທີ່ນຳເຂົ້າຜ່ານ URL ອອນລາຍ ສາມາດກຳກັນສະໄຕລ໌ທີ່ຫຼີກລ່ຽງການຊ້ຳກັນໄດ້ໂດຍອັດຕະໂນມັດ：

- `css(txt, root = document)`：ຫຼີກລ່ຽງການຊ້ຳກັນໃນ `root` ອີງຕາມເນື້ອໃນຂອງຂໍ້ຄວາມ, ໂດຍຈະສາກເຂົ້າຜ່ານ `CSSStyleSheet` ແລະ `adoptedStyleSheets` ເປັນອັນດັບທຳອິດ, ຖ້າບໍ່ຮອງຮັບ ຈະຫຼຸດລະດັບໄປຂຽນລົງໃນໂນດ `<style>`
- `cssLoad(url, doc = document)`：ຕາມ URL ທີ່ຈັດຮູບແບບໃຫ້ເປັນມາດຕະຖານເພື່ອຫຼີກລ່ຽງການຊ້ຳ, ແລ້ວເພີ່ມ `<link rel="stylesheet">` ເຂົ້າໄປໃນ `document.head`

### clipWrite

ນຳເຂົ້າຈາກ `@webc.site/web/clip.js`, ໂດຍເອີ້ນໃຊ້ `navigator.clipboard.writeText(text)` ຂອງເບຣົາເຊີເພື່ອຂຽນຂໍ້ຄວາມ.

### scrollBind

ນຳເຂົ້າຈາກ `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: ຜູກມັດແຖບເລື່ອນສຳຜັດ `bar` / ຕົວເລື່ອນ `si` ເຂົ້າກັບ `view` ແລະ `inner` ເມື່ອເລື່ອນເມົ້າ, ປັບຂະໜາດໂດຍອັດຕະໂນມັດຜ່ານ `ResizeObserver` ແລະ microtask, ສົ່ງຄືນຄູ່ຄ່າ `[sync, unmount]` ເພື່ອຄວບຄຸມ.
