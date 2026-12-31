# ການນຳທາງໂຄງຮ່າງບັນຊີລາຍເນື້ອຫາຂອງບົດຄວາມ

ສ່ວນປະກອບບັນຊີລາຍເນື້ອຫາທີ່ລອຍຢູ່ດ້ານຂວາ ທີ່ປະກອບຈາກ `Menu` ແລະ `scrollSpy` ຮ່ວມກັນ ຮອງຮັບການສະແກນຫົວຂໍ້ທີ່ມີ `id` ຈາກ container ຂອງບົດຄວາມໂດຍອັດຕະໂນມັດ ການເນັ້ນໜັກເມື່ອເລື່ອນໜ້າຈໍ ແລະ ການ hydrate ບັນຊີລາຍເນື້ອຫາ static ຈາກ SSG ໂດຍກົງ

## ຈຸດສຳຄັນໃນການເຊື່ອມຕໍ່

ກ່ອນອື່ນໃຫ້ໂຫຼດເນື້ອຫາຫຼັກ, ຈາກນັ້ນສົ່ງຜົນຂອງ `spyScan(article)` ໄປໃຫ້ດັດຊະນີ. ເມື່ອປ່ຽນບົດຄວາມ ໃຫ້ເອີ້ນ `init(title, src)`, ອົງປະກອບຈະແທນທີ່ການຕິດຕາມການເລື່ອນອັນເກົ່າ. ເມື່ອໃຊ້ຖັງເລື່ອນທີ່ກຳນົດເອງ ໃຫ້ສົ່ງຖັງດຽວກັນນັ້ນໄປໃຫ້ດັດຊະນີ. ເມື່ອປົດປະກອບ ໃຫ້ເອີ້ນ `unmount()`.

## ຕົວຢ່າງການໃຊ້ງານ

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// ການສະແກນ ແລະ render ໂດຍອັດຕະໂນມັດໃນ CSR
const [init, unmount] = Toc(aside)
init('ດັດຊະນີ', spyScan(article_el))

// ການ hydrate static ໃນ SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## ພາລາມິເຕີ ແລະ ສິ່ງທີ່ export

- `Toc(dom, scroll_view = window, offset = 110)` ສົ່ງຄືນ `[init, unmount]`.
- `init(title, src)` ປັບປຸງຊື່ຫົວຂໍ້ ແລະ ດັດຊະນີໃຫ້ສອດຄ່ອງກັນທັນທີ. `src` ເປັນອາເຣ `[[id, label, level, el?], ...]`, ເຊິ່ງຄືກັນກັບຜົນຂອງ `spyScan`.
- export ແບບມີຊື່ແມ່ນ `tocHydrate(root, scroll_view = window, offset = 110)`: ຮັບເອົາ node `.Menu.Toc` ທີ່ render ແບບ static ແລະ ຜູກເຊື່ອມການເນັ້ນໜັກເມື່ອເລື່ອນໜ້າຈໍ ສົ່ງຄືນຟັງຊັນ unmount
