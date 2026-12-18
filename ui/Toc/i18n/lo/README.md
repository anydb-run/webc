# ການນຳທາງໂຄງຮ່າງບັນຊີລາຍເນື້ອຫາຂອງບົດຄວາມ

ສ່ວນປະກອບບັນຊີລາຍເນື້ອຫາທີ່ລອຍຢູ່ດ້ານຂວາ ທີ່ປະກອບຈາກ `Menu` ແລະ `scrollSpy` ຮ່ວມກັນ ຮອງຮັບການສະແກນຫົວຂໍ້ທີ່ມີ `id` ຈາກ container ຂອງບົດຄວາມໂດຍອັດຕະໂນມັດ ການເນັ້ນໜັກເມື່ອເລື່ອນໜ້າຈໍ ແລະ ການ hydrate ບັນຊີລາຍເນື້ອຫາ static ຈາກ SSG ໂດຍກົງ

## ຕົວຢ່າງການໃຊ້ງານ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// ການສະແກນ ແລະ render ໂດຍອັດຕະໂນມັດໃນ CSR
const [setSource, setTitle, unmount] = Toc(aside, '目录', spyScan(article_el))

// ການ hydrate static ໃນ SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## ພາລາມິເຕີ ແລະ ສິ່ງທີ່ export

- ການສົ່ງອອກໂດຍຄັ້ງຫຼຸດ `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` ຖືກກຳນົດໃຫ້ເປັນອາເຣ `[[id, label, level, el?], ...]`, ຄືກັບຜົນສົ່ງອອກຂອງ `spyScan`, ສົ່ງຄືນ `[setSource, setTitle, unmount]`; ຖ້າຕ້ອງການສະແກນຈາກ container ຕ້ອງເອີ້ນ `spyScan(container)` ກ່ອນ
- export ແບບມີຊື່ແມ່ນ `tocHydrate(root, scroll_view = window, offset = 110)`: ຮັບເອົາ node `.Menu.Toc` ທີ່ render ແບບ static ແລະ ຜູກເຊື່ອມການເນັ້ນໜັກເມື່ອເລື່ອນໜ້າຈໍ ສົ່ງຄືນຟັງຊັນ unmount
