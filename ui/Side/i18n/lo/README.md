# Side ແຜງດຶງດ້ານຂ້າງ

ສ່ວນປະກອບດຶງດ້ານຂ້າງແບບແກ້ວເລື່ອນອອກມາ, ລວມມີ `ui/Scroll` ເລື່ອນແບບສຳຜັດ, ການປິດດ້ວຍຊັ້ນປິດ, ເຄຼດສັດສະເໜີ Esc ແລະ ການເລື່ອນດ້ວຍມືເພື່ອປິດໃນອຸປະກອນມືຖື

## ວິທີໃຊ້

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ເນື້ອຫາດຶງ'
  item.onclick = close
  body.append(item)
})

side.open()
```

## ພາລາມິເຕີ

- `dom`：ກ່ອງແມ່ສຳລັບການຕິດຕັ້ງໂນດດຶງ
- `render(body, close)`：ຟັງຊັນກັບຄືນສຳລັບການສະແດງເນື້ອຫາ, ສາມາດສົ່ງຄືນຟັງຊັນລ້າງຂໍ້ມູນ
- `side`：ທິດທາງເລື່ອນອອກມາ, ເລືອກໄດ້ຈາກ `'left'` (ຄ່າເລີ່ມຕົ້ນ), `'right'`, `'top'`, `'bottom'`
- `onClose`：ຟັງຊັນກັບຄືນທີ່ຖືກເຮັດໃຫ້ເມື່ອປິດ

ສົ່ງຄືນ `{ open, close, toggle, isOpen, body, sync, unmount }`
