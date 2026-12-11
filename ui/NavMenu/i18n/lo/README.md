# NavMenu ເມນູນຳທາງດ້ານເທິງແບບ Responsive

ໃນໜ້າຈໍຄອມພິວເຕີ ຈະສະແດງເຊື່ອມຕໍ່ນຳທາງແບບກະປູກແກ້ວໃນແນວນອນ (ໂຕເລືອກທີ່ກຳລັງເປີດໃຊ້ຈະມີເສັ້ນຂອບສອງເສັ້ນສີສົດ `.A`), ເມື່ອຄວາມກວ້າງໜ້າຈໍ `<= 700px` ຈະຫົດເຂົ້າເປັນປຸ່ມເຮັມເບີກວົງມົນໂດຍອັດຕະໂນມັດ, ກົດເພື່ອເປີດເມນູດຶງດ້ານຂ້າງ `ui/Side`, ພ້ອມທັງຮອງຮັບລາຍການເຊື່ອມຕໍ່ HTML `<a>` ແບບ Progressive Hydration Static Rendering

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

- `.NavList > .NavLink` ໃນໜ້າຈໍຄອມພິວເຕີ ແລະ `.NavDrawer > .NavLink` ໃນໜ້າຈໍມືຖື ໃຊ້ສະຖານະດຽວກັນ
- ສະຖານະເປີດໃຊ້ `.A` ໃຊ້ຮູບແບບ Glassmorphism ແກ້ວ ພ້ອມຄວາມຮູ້ສຶກຂອງເສັ້ນຂອບສອງເສັ້ນ `3px double`
- ຮອງຮັບການ Pre-render ໂດຍ SSG ແລະ Client-side Rendering ຂອງ Web
