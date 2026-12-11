# math ເຄື່ອງມື LaTeX ແບບເບົາໆ ສຳລັບແປງເປັນ MathML ດັ້ງເດີມ ແລະ ການໂຫຼດຟອນຕາມຄວາມຕ້ອງການ

ເຄື່ອງວິເຄາະສູດຄະນິດສາດ LaTeX ແລະ ເຄື່ອງປ່ຽນເປັນ MathML ດັ້ງເດີມ ທີ່ພັດທະນາດ້ວຍ JS ພຽງຢ່າງດຽວ ໂດຍບໍ່ຕ້ອງອາໄສເພດພັນນອກ, ມີຟອນ Latin Modern Math WOFF2 ທີ່ເຮັດໂດດເອງພ້ອມເຄື່ອງມືສຳລັບເອີ້ນໃຊ້ຕາມຄວາມຕ້ອງການ.

## ວິທີໃຊ້ງານ

```js
import mathml, { mathFontEnsure, mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// ຢູ່ຝັ່ງລູກຄ້າ ໃຫ້ເອີ້ນໃຊ້ @font-face ແລະ ສະໄຕລ໌ການຈັດໜ້າຕາມຄວາມຕ້ອງການ
mathFontEnsure()

// ການສ້າງເວັບໄຊແບບສະຖິດ (SSG) ໃຫ້ເພີ່ມແທັກໃສ່ສ່ວນຫົວແຕ່ໜ້າທີ່ມີສູດຄະນິດສາດເທົ່ານັ້ນ
const head_tags = mathHeadHtml('/font/math.woff2')
```

## ຄຸນສົມບັດ

- ການວິເຄາະຕົວສຳຫຼາດ ແລະ ການສ້າງ AST ຈະສົ່ງຜົນອອກເປັນ `<math>`、`semantics` ແລະ `<annotation encoding="application/x-tex">` ດັ້ງເດີມ
- ຮອງຮັບດັດຊະນີເທິງ-ລຸ່ມ, ໝູ່ເສດ, ຮາກ, ແມັດຣິກ, `cases`, `align`, ຕົວອັກສອນກຣີກ ແລະ ຕົວດຳເນີນການວິເຄາະ
- ໃຊ້ຟອນ `font/math.woff2`（Latin Modern Math）ທີ່ເຮັດໂດດເອງ, ເຊື່ອມຕໍ່ກັບ `ui/markdown` ເພື່ອໂຫຼດແບບໄດນາມິກຕາມຄວາມຕ້ອງການ, ໜ້າທີ່ບໍ່ມີສູດຄະນິດສາດຈະບໍ່ມີການໃຊ້ຟອນ ແລະ ສະຄຣິບເສີມເລີຍ
