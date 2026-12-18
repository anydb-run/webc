# ແຖບນຳທາງແບບຟ້າວເບິ່ງທີ່ຊັດເຈນ

ແຖບນຳທາງທີ່ມີຊ່ອງສາກທັງສອງດ້ານ ເປັນໂຕທັດ ບໍ່ມີຂອບ, ແບ່ງປັນໂທເຄັນການຈັດແຈງຂອງ `Lg` ຄື `--w-max` ແລະ `--pad-x` ເພື່ອຈັດໃຫ້ແລ່ນກົງກັບນຳເນື້ອຫາດ້ານລຸ່ມ, ຮອງຮັບການເກັບເຂົ້າອັດຕະໂນມັດເມື່ອເລື່ອນລົງຕາມຖັງເລື່ອນ ແລະ ລອຍອອກມາເມື່ອເລື່ອນຂຶ້ນ, ພ້ອມທັງສົ່ງອອກ `[onNav, navEmit]` ທີ່ອີງໃສ່ `rx.hook(true)` ເພື່ອໃຫ້ເຊື່ອມຕໍ່ສະຖານະພາຍນອກ ເຊັ່ນ `--nav-top` ໄດ້ທົ່ວໜ້າ.

## ຕົວຢ່າງການໃຊ້ງານ

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## ພາລາມິເຕີ ແລະ ການສົ່ງອອກ

- ສົ່ງອອກໂດຍປົກກະຕິ `Nav(dom, scroll_view, onState)`: ຕິດຕັ້ງຊ່ອງສາກດ້ານຊ້າຍ-ຂວາ ແລະ ຕິດຕາມການສະແດງ/ຊຸກຫຼີກຕາມການເລື່ອນ, ສົ່ງຄືນ `[left, right, unmount]`
- ສົ່ງອອກແບບມີຊື່ `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: ຜູກໂຈດໂນດນຳທາງທີ່ມີຢູ່ແລ້ວ ແລະ ແບ່ງປັນການແຈ້ງເຕືອນສະຖານະການສະແດງ/ຊຸກຫຼີກ
