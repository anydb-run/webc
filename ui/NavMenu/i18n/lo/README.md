# NavMenu ເມນູນຳທາງດ້ານເທິງແບບ Responsive

ໃນໂໝດເດສກ໌ທັອບ ຈະສະແດງລິ້ງນຳທາງແບບກະປູນແກ້ວທີ່ເປັນເອກະລາດຈາກກັນໃນແນວນອນ (ນຳໃຊ້ `.BtnP` ຈາກ `Btn` ເຊັ່ນເກົ່າ, ມີຄວາມສູງ ແລະ ຄວາມຮູ້ສຶກຄືກັນກັບ `.BtnC` ທີ່ຢູ່ດ້ານຂວາ, ສ່ວນລິ້ງທີ່ກຳລັງເລືອກ `.A` ຈະຖືກໝາຍດ້ວຍເງົາແບບເລິກເຂົ້າ), ເມື່ອຄວາມກວ້າງຂອງໜ້າຕ່າງ `<= 700px` ຈະຫົດລົງເປັນປຸ່ມແຮມເບີເກີວົງມົນໂດຍອັດຕະໂນມັດ, ເມື່ອກົດຈະເປີດແຜງນຳທາງດ້ານຂ້າງ `ui/Side` ຂຶ້ນມາ, ພ້ອມທັງຮອງຮັບລາຍການລິ້ງ HTML `<a>` ທີ່ສາມາດເຮັດການເຮັດໃຫ້ເປັນກາງແບບຄ່ອຍເປັນຄ່ອຍໄດ້.

## ວິທີໃຊ້ງານ

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// ການສະແດງເບື້ອງລູກຄ້າ
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['ໜ້າຫຼັກ', '/zh/', true],
    ['ເອກະສານ', '/zh/doc/dev', false],
    ['ສ່ວນປະກອບ', '/zh/ui/', false]
  ],
  document.body
)

// SSG Static HTML Progressive Hydration (ຮັກສາແທັກ `<a>` ໃຫ້ສະແດງໂດຍກົງສຳລັບ SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## ຄຸນສົມບັດ

- `.NavList > .NavLink.BtnP` ໃນໂໝດເດສກ໌ທັອບ ແລະ `.NavDrawer > .NavLink` ໃນແຜງນຳທາງໂໝດມືຖື ໃຊ້ສະຖານະດຽວກັນ
- ຮູບແບບຂອງລິ້ງໃນໂໝດເດສກ໌ທັອບມາຈາກ `.BtnP` ໂດຍສົມບູນ, ບໍ່ມີຂອບເພີ່ມເຕີມ, ຂອບດ້ານຊ້າຍຢູ່ໃນເສັ້ນດຽວກັນກັບພາກສ່ວນເນື້ອຫາຂອງໜ້າ `.PageW`, ຈຶ່ງບໍ່ຈຳເປັນຕ້ອງໃຊ້ margin ຕິດລົບເພື່ອຊົດເຊີຍ
- ຮອງຮັບການ Pre-render ໂດຍ SSG ແລະ Client-side Rendering ຂອງ Web
