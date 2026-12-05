# ອົງປະກອບສະຫຼັບແຜ່ນປ້າຍ (ສະໜັບສະໜູນແຜນທີ່ເລືອກໄດ້ ແລະ ການບັນທຶກຂໍ້ມູນໄວ້ໃນເຄື່ອງ)

ອົງປະກອບແຖບປ້າຍທີ່ໃຊ້ງານໄດ້ຫຼາຍແພລດຟອມ, ສະໜັບສະໜູນທັງການສະຫຼັບປ້າຍເພື່ອນຳທາງຢ່າງດຽວ ແລະ ມຸມມອງແຜ່ນທີ່ມີແຜນທີ່ເນື້ອຫາ.

## ຕົວຢ່າງການໃຊ້ງານ

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## ພາລາມິເຕີ ແລະ ຄ່າທີ່ສົ່ງຄືນ

- `dom`: ເນັດໂຕແມ່ສຳລັບຕິດຕັ້ງ
- `item_li`: ອາເຣກຳນົດຄ່າປ້າຍ `[[val, label, renderPanel?], ...]`, ໂດຍ `label` ສາມາດເປັນສະຕຣິງ ຫຼື ຟັງຊັນ
- `active_val`: ຄ່າຂອງປ້າຍທີ່ເລືອກໄວ້ເປັນຄ່າເລີ່ມຕົ້ນ
- `onChange(val)`: ຟັງຊັນເອີ້ນກັບເມື່ອປ້າຍທີ່ເລືອກປ່ຽນ
- `store_key`: ຊື່ແກນສຳລັບການບັນທຶກໄວ້ໃນ `localStorage` (ເລືອກໃຊ້ໄດ້)
- ສົ່ງຄືນ `[setVal, unmount]`: ຟັງຊັນສະຫຼັບດ້ວຍຕົນເອງ ແລະ ຟັງຊັນລຶບອອກ
