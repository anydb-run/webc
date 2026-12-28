# ການນຳທາງແທັບທີ່ປັບລັກສະນະນອກເໜືອໄດ້

[Tab](https://webc.site/zh/ui/Tab) ແລະ [TabLine](https://webc.site/zh/ui/TabLine) ຮ່ວມກັນໃຊ້ສະຖານະເລືອກ ແລະ ການດຳເນີນການດ້ວຍປີ້ນແບບດຽວກັນ. ຖ້າຕ້ອງການພຽງແຕ່ການນຳທາງແທັບ ສາມາດໃຊ້ໄດ້ໂດຍກົງ.

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', 'ມື້'], ['week', 'ອາທິດ']],
  'day',
  (value, keyboard) => show(value)
)
```

- ແຕ່ລະຂໍ້ມູນຕາມລຳດັບແມ່ນຄ່າ, ແປ້ນ ແລະ `render(button, label)` ທີ່ສາມາດມີໄດ້. callback ສຳລັບການແດງສາມາດກັບຄືນຟັງຊັນດຸ່ນໄດ້.
- ປຸ່ມປີ້ນທາງຊ້າຍ-ຂວາສະຫຼັບປ່ຽນແບບຮອບວຽນ, `Home` ແລະ `End` ເລືອກຂໍ້ມູນທຳອິດ ແລະ ທ້າຍສຸດ. ປຸ່ມແປ້ນໃຊ້ `.TabBtn`, ເມື່ອຖືກເລືອກຈະເພີ່ມ `.A`.
- ເມື່ອໃຊ້ `setVal(value, false)`, ການປ່ຽນຈະບໍ່ໃຫ້ຕົວປ່ຽງທີ 4 `onChange(value, keyboard)` ຖືກກະຕຸ້ນ. ຕົວປ່ຽງທີ 5 `onSelect(value, index, previous)` ໃຊ້ເພື່ອປັບວິວພາຍນອກໃຫ້ເປັນດຽວກັນ, ແລະ ຖືກເຮັດໃນເວລາເລີ່ມຕົ້ນ ແລະ ການປ່ຽນແບບບໍ່ເຫັນ. ໃນຄ້າຍຄັ້ງທຳອິດ, ເລກຖັນຂອງຂໍ້ມູນກ່ອນໜ້າແມ່ນ -1.
- ໃຊ້ `setLabels(labels)` ເພື່ອປັບແປ້ນໃນບ່ອນດຽວ, ເມື່ອຕັດອອກ ໃຫ້ເອີ້ງ `unmount()`.

## ຕົວປ່ຽງ ແລະ ການນຳອອກ

- `TabBase(dom, item_li, active_val, onChange, onSelect)` ກັບຄືນ `{ nav, setVal, setLabels, unmount }`. `item_li` ແຕ່ລະຂໍ້ມູນແມ່ນ `[value, label = '', render?]`, `render(button, label)` ສາມາດກັບຄືນຟັງຊັນດຸ່ນໄດ້. ຖ້າ `active_val` ບໍ່ມີ, ຈະເລືອກຂໍ້ມູນທຳອິດ.
- `onChange(value, keyboard)` ຖືກກະຕຸ້ນໃນເວລາຜູ້ໃຊ້ປ່ຽນ, `keyboard` ສະແດງວ່າເປັນການປ່ຽນດ້ວຍປີ້ນ. `onSelect(value, index, previous)` ຖືກກະຕຸ້ນຫຼັງຈາກການເລີ່ມຕົ້ນ, ການປ່ຽນຂອງຜູ້ໃຊ້ ແລະ ການປ່ຽນແບບບໍ່ເຫັນ, ເຊິ່ງໃນການເລີ່ມຕົ້ນ ເລກຖັນຂອງຂໍ້ມູນກ່ອນໜ້າແມ່ນ -1.
- `setVal(value, notify = true, keyboard = false)` ປັບຄ່າທີ່ເລືອກ, ເມື່ອ `notify` ເປັນ false ຈະບໍ່ເອີ້ງ `onChange`. `setLabels(label_li)` ປັບຄຳຂໍ້ຄວາມໃນແປ້ນຕາມເລກຖັນ, ຂໍ້ມູນທີ່ບໍ່ໄດ້ໃຫ້ຈະເກີນຄືເກີນ.
