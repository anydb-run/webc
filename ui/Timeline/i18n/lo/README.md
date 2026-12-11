# ການນຳທາງເສັ້ນເວລາແບບບັດວັນທີ ແລະ ການຈັດກຸ່ມຕາມປີ

ການນຳທາງເສັ້ນເວລາຕາມປີແບບຖືກຕິດແປ້ງສຳລັບລາຍການບົດຄວາມບລັອກ ແລະ ບັນທຶກເວີຊັນ, ໃນເຄື່ອງຄອມພິວເຕີຈະສະແດງເປັນບັດແກ້ວແຫຼວທີ່ບໍ່ມີເງົາພາຍນອກ ແລະ ຂອບເລືອກແບບ `3px double`, ສ່ວນໃນອຸປະກອນມືຖື (`<= 860px`) ຈະຫົດເຂົ້າເປັນແຖວສະໜິດແນວນອນ ແລະ ມີກ່ອງເກັບຂໍ້ມູນ `Side` ແບບຄົບຖ້ວນ, ຮອງຮັບການແຣນເດີ້ດ້ວຍ CSR ແລະ ການເຮັດໃຫ້ DOM ສະຖາບິດເປັນສະຖານະໜຶ່ງແບບ SSG

## ຕົວຢ່າງການໃຊ້ງານ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ບລັອກ',
  [['2026', [['ການປ່ອຍເອັນຈີນ', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// ການເຮັດໃຫ້ DOM ສະຖາບິດເປັນສະຖານະໜຶ່ງແບບຄ່ອຍເປັນຄ່ອຍໄປ
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## ພາລາມິເຕີ ແລະ ການສົ່ງອອກ

- ການສົ່ງອອກແບບພື້ນຖານ `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：ສົ່ງຄືນ `{ setGroups, setActive, setTitle, unmount }`
- ການສົ່ງອອກແບບມີຊື່ `timelineHydrate(root, pop_dom, onPick)`：ເຮັດໃຫ້ບັດທີ່ໂດດເດັ່ນໃນອຸປະກອນມືຖືຢູ່ກາງ ແລະ ເຊື່ອມຕໍ່ກ່ອງເກັບຂໍ້ມູນໃຫ້ກັບປຸ່ມກະຕຸ້ນ, ສົ່ງຄືນຟັງຊັນການຢຸດເຊົາ
