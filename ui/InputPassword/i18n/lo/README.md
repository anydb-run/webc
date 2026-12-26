# ຂົ້າໃສ່ລະຫັດຜ່ານທີ່ສາມາດເບິ່ງໄດ້

ໃຊ້ `webc add InputPassword` ເພື່ອເພີ່ມ. ອົງປະກອບນີ້ນຳໃຊ້ຄືນ [Input](https://webc.site/zh/ui/Input) ສຳລັບປ້າຍລອຍ ແລະ ຂົ້າໃສ່ແບບດັ້ງເດີມ. ກົດໄອຄອນຮູບຕາທາງຂວາເພື່ອສະຫຼັບການສະແດງ/ເຊື່ອງ, ຮັກສາຄ່າທີ່ເຂົ້າ ແລະ ຕຳແໜ່ງເຄີເຊີ.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('ລະຫັດຜ່ານໃໝ່', 'ກະລຸນາເຂົ້າລະຫັດຜ່ານໃໝ່')
```

- `InputPassword(dom, value?, cls?)` ເຊື່ອງລະຫັດຜ່ານໂດຍດັ້ງຕາມ, ຄ່າເລີ່ມຕົ້ນວ່າງ. `cls` ຮອງຮັບ `Sm`, `Err` ແລະ [ສະໄລ້ Input](https://webc.site/zh/ui/Input) ອື່ນໆ.
- ການເຂົ້າສູ່ລະບົບໃຊ້ `current-password` ໂດຍດັ້ງຕາມ. ເມື່ອລົງທະບຽນ ຫຼື ຕັ້ງລະຫັດຜ່ານໃໝ່, ໃຫ້ຕັ້ງ `input.autocomplete` ເປັນ `new-password`.
- `init(label, hint?)` ອັບເດດປ້າຍ ແລະ ຂໍ້ໝາຍເຫດເມື່ອເຊື່ອມ ໃນເທື່ອດຽວ; ບໍ່ຖ້າຍຂໍ້ໝາຍເຫດ ຈະລຶບຂໍ້ເກົ່າ. ສາມາດເອີ້ນໃນ callback ຂອງ `$i18n`. ຂໍ້ຄວາມອ່ານສຽງຂອງປຸ່ມເບິ່ງ ຖືກອັບເດດໂດຍອົງປະກອບເອງ.
- ຕັ້ງ `input.disabled = true` ຈະເຊື່ອງປຸ່ມເບິ່ງ. ເອີ້ນ `unmount()` ຈະລຶບລະຫັດຜ່ານ, ລຶບໂນດ ແລະ ການຟັງ.
