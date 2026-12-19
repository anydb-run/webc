# ເມື່ອ RPC ຕ້ອງການການລອກອິນ ໃຫ້ເປີດໜ້າຕ່າງການລອກອິນໂດຍອັດຕະໂນມັດ

ເຮັດການດຳເນີນ `webc add Auth.hix` ເພື່ອຕິດຕັ້ງ [Auth](https://webc.site/zh/ui/Auth) ແລະ ແດັບເຕີ RPC. ເມື່ອທັງໝົດເວັບໄຊໄດ້ເອີ້ນໃຊ້ [init(url) ຂອງ api](https://webc.site/zh/ui/api) ແລ້ວ, ພຽງແຕ່ເລີ່ມຕົ້ນການຈັດການບັນຊີ ແລະ ເລືອກວິທີການລອກອິນ, ບໍ່ຈຳເປັນຕ້ອງຜູກຕິດໜ້າຕ່າງປັອບອັບຊ້ຳອີກ.

## ການເຊື່ອມຕໍ່ແຍກຕ່າງຫາກ

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## ຄ່າກັບຄືນຂອງອິນເຕີເຟສບັນຊີ

ອະດັບເຕີໃຊ້ [ອິນເຕີເຟສບັນຊີຂອງ Auth](https://webc.site/zh/ui/Auth) ໂດຍກົງ. ເມື່ອຕໍ່ເຊື່ອມ RPC ທີ່ຖືກສ້າງຂຶ້ນ, ຜົນລັບຫຼັງຈາກແຕ່ລະຟັງຊັນສຳເຣັດແມ່ນດັ່ງນີ້.

- `accountLi()` ກັບຄືນ array ທີ່ປະກອບດ້ວຍ `[uid, name, state, method, account?, avatar?]`, ລາຍການວ່າງກັບຄືນ `[]`. `method` ຂອງບັນຊີຝ່າຍທີສາມແມ່ນ platform ID, ຊື່ platform ຖືກແປໂດຍ frontend. `avatar` ທີ່ເລືອກໄດ້ແມ່ນທີ່ຢູ່ຂອງຮູບໜ້າ.
- `loginEmail(email, password)` ແລະ `switchAccount(uid)` ຄືນ `[uid, name]`. ລະຫັດໂທລະສັບ, ຂໍ້ຄວາມ SMS ແລະ ການເຂົ້າສູ່ລະບົບຜ່ານຝາຍທີສາມກໍ່ໃຊ້ຮູບແບບນີ້.
- `signout(uid)`, `signoutAll()` ແລະ `forget(uid)` ຄືນ `ACCEPTED` (1). ຖ້າການເຮັດຖືກປະຕິເສດ ຄືນ `REJECTED` (0), ເມື່ອເຂົ້າສູ່ລະບົບ ແອັກຄາວັນບໍ່ໄດ້ບັນທຶກ ຄືນ `NOT_REGISTERED` (-1). ໂຈໂຫດຂອງຮ້ອງຂໍຖືກສົ່ງອອກໂດຍກົງ.

## ໜ້າຈໍປ່ອງການເຂົ້າສູ່ລະບົບ ແລະ ຮ້ອງຂໍເດີມ

- `authHix()` ຈະຜູກ `authDialog` ເຂົ້າກັບ RPC. ເມື່ອສ້າງຟອມປັອບອັບແບບກຳນົດເອງ ໃຫ້ເອີ້ນ `init(dialog)`; ທັງສອງວິທີຈະສົ່ງຄືນຟັງຊັນໂຕ້ແທ້ງ.
- `dialog()` ສົ່ງຄືນ `[result, close]`. ເມື່ອລອກອິນສຳເລັດ `await result` ຈະໄດ້ `[uid, name]`, ເມື່ອປິດຈະໄດ້ `false`. `close()` ພຽງແຕ່ປິດໜ້າຕ່າງ, ການລອກອິນທີ່ສົ່ງໄປແລ້ວຍັງຄົງດຳເນີນຕໍ່ໄປ.
- ເມື່ອໄດ້ຮັບ `NeedSignin`, ການຂໍ້ມູນທີ່ເກີດຂຶ້ນພ້ອມກັນຈະໃຊ້ໜ້າຕ່າງປັອບອັບຮ່ວມກັນ. ແຕ່ລະການຂໍ້ມູນຍັງຄົງລົ້ມເຫຼວຕາມສະຖານະເດີມ, ແລະ ຫຼັງຈາກລອກອິນສຳເລັດແລ້ວ ຈະຂຶ້ນກັບວ່າໂຕໂປຣເກຣມຈະລອງໃໝ່ຫຼືບໍ່. ຖ້າຍັງບໍ່ໄດ້ເລີ່ມຕົ້ນການຈັດການບັນຊີ ຈະບໍ່ສະແດງໜ້າຕ່າງປັອບອັບ.
- ເມື່ອປ່ຽນເວັບໄຊ ໃຫ້ເອີ້ນ `offDialog()` ເພື່ອປິດຟອງແລະຍົກເລີກການຜູກພັນ, ແລ້ວເອີ້ນ `offEmail()`, `offAccounts()` ແລະ `offRpc()` ເພື່ອປ່ອຍຊັບພະຍາກອນການຕັ້ງຄ່າອື່ນໆ.
