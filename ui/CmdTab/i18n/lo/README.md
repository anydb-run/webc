# ໜ້າແຜງສະຫຼັບຄຳສັ່ງຈາກຫຼາຍແຫຼ່ງ

ໜ້າແຜງສະແດງຄຳສັ່ງປະສົມທີ່ລວມ `Tab`, `Select`, `Code` ແລະ `store` ເຂົ້າກັນ ຮອງຮັບການແຊກຕົວເລືອກແບບດຣອບລົງໃນຫົວຂໍ້ແຜງ ການເຊື່ອມໂຍງຜົນທາງການຂອງຄຳສັ່ງແບບທັນທີ ແລະ ການບັນທຶກການຕັ້ງຄ່າສ່ວນຕົວທ້ອງຖິ່ນຢ່າງຄົງທີ່

## ຕົວຢ່າງການໃຊ້ງານ

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'ອອນລາຍ',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'ທ້ອງຖິ່ນ',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## ພາລາມິເຕີ ແລະ ຄ່າສົ່ງຄືນ

- `dom`: ໂນດ DOM ແມ່ທີ່ຈະຕິດຕັ້ງ
- `tab_li`：ລາຍການຊຸດທູເປິບແທັບ `[val, label, opt_li, renderCmd, code_lang, opt_store_key]` ໂດຍທີ່ `opt_li` ແມ່ນລາຍການຊຸດທູເປິບ `[[value, label, meta?], ...]`
- `active_val`: ຄ່າກຸ່ງແຜງທີ່ເປີດໃຊ້ເປັນຄ່າເລີ່ມຕົ້ນ
- `store_key`: ຊື່ກຸ່ງທາງເລືອກສຳລັບການບັນທຶກການເລືອກແຜງຢ່າງຄົງທີ່
- ສົ່ງຄືນ `[setLabels, refresh, unmount]`: ຟັງຊັນອັບເດດຫົວຂໍ້ແຜງແບບໄດນາມິກ ບັງຄັບໂຫຼດຄຳສັ່ງຄືນໃໝ່ ແລະ ຟັງຊັນລຶບຂໍ້ມູນເມື່ອປິດການໃຊ້ງານ
