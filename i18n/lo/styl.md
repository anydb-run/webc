# ສາກົນການອອກແບບຮູບແບບ ແລະ ການອອກແບບສື່ຕໍ່

ອີງໃສ່ design tokens ຈາກ [Lg](../../ui/Lg/), ລະນະພາບສື່ຕໍ່ [Bg](../../ui/Bg/) ແລະ ລະບົບປຸ່ມ [Btn](../../ui/Btn/), ຮັກສາຮູບແບບໃຫ້ງ່າຍດາຍ ແລະ ນຳໃຊ້ຄືນໄດ້, ບໍ່ຂຽນ gradient ແລະ ຕົວຖື່ງຂະໜາດຊ້ຳດ້ວຍມື.

## 1. ການນຳໃຊ້ຄືນອົງປະກອບຮູບແບບພື້ນຖານ ແລະ ຕົວປ່ຽນ design tokens

- ສີ, ການເລື່ອນສີ ແລະ ພາລາມິເຕີການຈັດແຈງທີ່ນຳໃຊ້ຫຼາຍບ່ອນ ໃຫ້ໃຊ້ຕົວແປຫຼັກທີ່ກຳນົດໄວ້ຢ່າງຫຍໍ້ໃນ `:root` ດ້ວຍ `Lg` ເປັນກ່ອນ (ມີຄ່າເລີ່ມຕົ້ນສຳຮອງເພື່ອໃຫ້ສາມາດຕົວຢ່າງແຕ່ລະສ່ວນປະກອບໄດ້ດ້ວຍຕົນເອງ); ສ່ວນຄ່າທາງສາຍຕາສະເພາະບ່ອນທີ່ໃຊ້ພຽງສ່ວນປະກອບດຽວ ໃຫ້ຂຽນໂດຍກົງໃນ `_.styl` ຂອງສ່ວນປະກອບນັ້ນ:
  - ລະດັບສີ: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - ແຈ້ງໜັກ ແລະ feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - ພື້ນຜິວ ແລະ ຫົວຂໍ້: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - ຈັງຫວະການຈັດແຈງ: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- ຮູບແບບປຸ່ມນຳມາຕັ້ງໃນ JS ໂດຍ `import '../Btn/_.js'` ແລະ ນຳໃຊ້ຄືນ class names, ຈ້າກເດັດການຂຽນຂະໜາດ ແລະ background ປຸ່ມໃນອົງປະກອບຄົງເປັນ ຫຼື ໃນ `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: ປຸ່ມປົກກະຕິ, ສີຫຼັກ ແລະ ປຸ່ມເຕືອນ
  - `.BtnC`: ປຸ່ມອົງປະກອບ floating ຮູບມົນ `44x44px` (`Back`, `I18nBtn`, `SearchBtn` ນຳໃຊ້ຮ່ວມ)
  - `.BtnIco`: ປຸ່ມ icon inline `32x32px` (auto `flex-shrink: 0` ເພື່ອຕ້ານການ wrap)
- ບໍລິມາດພື້ນຫາສຳລັບ debug ໜ້າ ຫຼື ອົງປະກອບດຶງສະເພາະ ນຳມາຕັ້ງຜ່ານ JS `import '../Bg/_.js'` ເພື່ອນຳໃຊ້ຄືນລະນະພາບສື່ຕໍ່ສີນ້ຳໄຫຼອ່ອນໄຫວ, ບໍ່ copy-paste gradient ບໍລິມາດພື້ນຫາ.

## 2. ຊ່ວງ ແລະ ການກັນ class name collision

- ຮູບແບບທັງໝົດຂຽນຢູ່ໃນ root class ຂອງອົງປະກອບເອງ (ເຊັ່ນ: `.Card`, `.Tab`, `.Box`).
- class ຂອງລຸກພາຍໃນອົງປະກອບຖືກຫ້າມທີ່ຈະມີຊື່ດຽວກັບ root class ຂອງອົງປະກອບອື່ນ, ເພື່ອຕ້ານ style leakage ເມື່ອປະສົມປະສານ:
  - ໂຊກເນື້ອຫາປ່ອງໂຍນ `Box` ໃຊ້ `.BoxCard`, ບໍ່ໃຫ້ເປັນຊື່ດຽວກັບ `.Card` ຂອງອົງປະກອບ `Card`
  - ແຖບ tabs `Tab` ໃຊ້ `.TabNav`, ບໍ່ໃຫ້ເປັນຊື່ດຽວກັບ `.Nav` ຂອງອົງປະກອບ `Nav` (ເພື່ອຫຼີກລ່ຽງ inheritance ຂອງ `pointer-events: none`)
  - ປ້ອຍ demo `Scroll` ໃຊ້ `.Item`, ບໍ່ໃຫ້ເປັນຊື່ດຽວກັບ `.Card`
- ຈ້າກເດັດການ `@import` ເຂົ້າອົງປະກອບອື່ນໃນ `_.styl` ຫຼື `demo/_.styl`; ຮູບແບບຂໍ້ມູນຜ່ານ JS `import '../Other/_.js'` ອັດຕະໂນມັດ.

## 3. ລາຍລະອຽດການອອກແບບ liquid glass ສື່ຕໍ່

- ລົບ nesting ຂອງຫ່ອງຂາວຂະໜາດໃຫຍ່: ເນື້ອຫາຕັ້ງ layout ດ້ວຍກົງໆໃນລະນະພາບສື່ຕໍ່ `Bg`, ຫຼີກລ່ຽງ heavy white panels ແລະ ແຖງຂາວ full-width ທີ່ຕົ້ນໜ້າ.
- ເມນູຫຼຸດລົງໃຫ້ໃຊ້ຊັ້ນລອຍແກ້ວທີ່ປັບແຕ່ງແລ້ວ `.SelMenu` ຂອງ [Select](../../ui/Select/) ເພື່ອຫຼີກລ່ຽງການເປີດເມນູ `<select>` ສີດຳແບບເດີມຂອງເບຣົວເຊີໂດຍກົງ ເຊິ່ງຈະທຳລາຍຄຸນນະພາບ.
- ລາຍລະອຽດ mobile ແລະ ການ align:
  - ຕົວເລືອກເລື່ອນໃນ popup ຄົ້ນຫາ `.CardLi` ແລະ input ຕົ້ນໜ້າ `.SearchHead` ຮັກສາ left-right border alignment ສູນເສຍ
  - mobile popup ຄົ້ນຫາ align ຕົ້ນໜ້າ ເພື່ອຫຼີກລ່ຽງ soft keyboard, ຂະໜາດຕົວໜັງສື່ input ບໍ່ນ້ອຍກວ່າ `16px` ເພື່ອຕ້ານ iOS auto-zoom
  - narrow-screen grid auto-collapse ເປັນ single column, ໃຫ້ແນ່ໃຈວ່າ `scrollWidth <= innerWidth`

## 4. ຂໍ້ກຳນົດການຂຽນ Stylus, ຟອນ ແລະ ຊັບພະຍາກອນ

- ຫ້າມກຳນົດ `font-family` ໃນ `.styl` ຂອງສ່ວນປະກອບທົ່ວໄປ ແລະ `demo/`; ຟອນອອນລາຍແບບປ່ຽນແປງໄດ້ທັງໝົດຂອງເວັບໄຊຈະຖືກຝັງຢ່າງເປັນເອກະພາບຜ່ານຟີລດ໌ `css:` ຂອງ [site.nt](../../site/site.nt) (ໂດຍປົກກະຕິຈະໂຫຼດຟອນ sans-serif `t` ແລະ ຟອນໄຟຕ໌ `c` ຈາກຊຸດຟອນ `18s`), [Bg](../../ui/Bg/) ຈະກຳນົດຟອນທົ່ວໄປ, ການສືບທອດຟອນຂອງອົງປະກອບຟອມ ແລະ ຄລາສເຄື່ອງມືໄຟຕ໌ `.Mono` ຢ່າງເປັນເອກະພາບຜ່ານ `@layer base` (ການສະແດງ ຫຼື ການປ້ອນຂໍ້ຄວາມແບບໄຟຕ໌ໃຫ້ເພີ່ມຄລາສ `Mono` ຫຼື ໃຊ້ `<code>`/`<pre>`).
- ຂຽນ standard CSS properties, ບໍ່ຂຽນ `-webkit-` prefix ດ້ວຍມື; pixel dimensions ໃຫ້ເອົາ integer `px`.
- Stylus ໃຊ້ແຕ່ basic indentation ແລະ variables, ຈ້າກເດັດ custom functions ຫຼື complex mixins.
- Component icons ໃນ `ui/<Comp>/svg/`, ໃນ `_.styl` ໃຊ້ relative path `./svg/xxx.svg`; `webc dl` ແລະ `webc pub` ຈະ auto-scan, inline ຫຼື extract deduplicate ອັດຕະໂນມັດ.
