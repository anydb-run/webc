# ການນຳທາງເສັ້ນເວລາແບບບັດວັນທີ ແລະ ການຈັດກຸ່ມຕາມປີ

ລາຍການກາດວັນທີທີ່ຈັດກຸ່ມຕາມປີ ສຳລັບລາຍການບົດຄວາມໃນບລັອກແລະບັນທຶກເວີຊັນ, ໃນເດສກ໌ທັອບເປັນແຖບດ້ານຂ້າງແບບຕິດຢູ່ດ້ານເທິງ, ໃນໜ້າຈໍແຄບ（`<= 860px`）ຈະປ່ຽນເປັນລາຍການທຳມະດາທີ່ກວ້າງເຕັມໜ້າ, ຮອງຮັບການເຣນເດີ CSR ແລະການໄຮເດຣດແບບສະຖິດຂອງ SSG.

## ຕົວຢ່າງການໃຊ້ງານ

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ບລັອກ',
  [['2026', [['ການປ່ອຍເອັນຈີນ', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// ໄຮເດຣດ DOM ແບບສະຖິດແບບຄ່ອຍເປັນຄ່ອຍໄປ（ເມົາຕ໌ຕົວກັ່ນຕອງແທັກແບບດຣອບດາວ）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## ພາລາມິເຕີ ແລະ ການສົ່ງອອກ

- ການສົ່ງອອກຄ່າເລີ່ມຕົ້ນ `Timeline(dom, title, group_li, onPick, extraRender)`：ສົ່ງຄືນ `{ setGroups, setActive, setTitle, unmount }`
- ການສົ່ງອອກແບບມີຊື່ `timelineHydrate(root)`：ໄຮເດຣດດຣອບດາວ `.TagFilter` ທີ່ SSR ສົ່ງອອກໂດຍກົງໃຫ້ເປັນ `ui/TagFilter`, ເຊື່ອງກາດທີ່ບໍ່ກົງກັນແລະປີທີ່ບໍ່ມີກາດຕາມ `data-tag` ຂອງກາດ, ສົ່ງຄືນຟັງຊັນສຳລັບຖອນການເມົາຕ໌
