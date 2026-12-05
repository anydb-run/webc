# ປຸ່ມສະຫຼັບພາສາ ແລະ ໜ້າຕ່າງປັອບອັບເລືອກການເລື່ອນເຊີງສົມມຸດ

ລວມເອົາລາຍການພາສາຈາກ `@i18n.site/lang`, ໂດຍປະສານກັບ `Box` ແລະ `Scroll` ເພື່ອສະໜອງປະສົບການປ່ຽນພາສາໂດຍບໍ່ຕ້ອງໂຫຼດໜ້າໃໝ່.

## ຕົວຢ່າງການໃຊ້ງານ

```js
import { CODE } from '@i18n.site/lang/CODE.js'
import I18n, { i18nOpen } from './I18n/_.js'

const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## ຄຳອະທິບາຍໂຕເຊື່ອມຕໍ່ API

- ສົ່ງອອກ `I18n(dom, code_li, pop_dom, onPick)` ເປັນຄ່າເລີ່ມຕົ້ນ: ຕິດຕັ້ງປຸ່ມໄອຄອນພາສາ ແລະ ສົ່ງຄືນ `unmount()`
- ການສົ່ງອອກຊື່ `i18nOpen(pop_dom, code_li, onPick, onClose)`：ເປີດໜ້າຕ່າງເລືອກພາສາໂດຍກົງ
