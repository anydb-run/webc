# math ເຄື່ອງມື LaTeX ແບບເບົາໆ ສຳລັບແປງເປັນ MathML ດັ້ງເດີມ ແລະ ການໂຫຼດຟອນຕາມຄວາມຕ້ອງການ

ໃຊ້ JS ລ້ວນໆເພື່ອ compile ສູດ LaTeX ໃຫ້ເປັນ MathML ແບບ native. ໃຊ້ຮ່ວມເຫຼັ້ມການສະແກນອັກຂະໂມ, ການຈັບຄູ່ປີກ ແລະ ການ escape ຂອງ [scan](../../../scan/i18n/zh/README.md) ກັບ [Markdown](../../../markdown/i18n/zh/README.md), ບໍ່ມີ dependency ຈາກພາກສ່ວນທີ 3 ໃນການ parse.

## ຈຸດສຳຄັນໃນການເຊື່ອມຕໍ່

ການເອີ້ນໃນຮູບແບບຂັ້ນຕ່ຳຄື `mathml(tex)` ຈະສົ່ງຄືນ HTML string ຂອງສູດໃນເນື້ອໂຕ. ຖ້າຕ້ອງການໃຫ້ສູດຢູ່ຄົນລະເສັ້ນ ໃຫ້ສົ່ງ `true` ເປັນພາຣາມິເຕີຕົວທີສອງ. ດ້ານ browser ສາມາດໃຊ້ `mathFontEnsure(url)` ເພື່ອໂຫຼດຟອນ, ສ່ວນໜ້າ static ໃຫ້ໃຊ້ `mathHeadHtml(url)` ເພື່ອສ້າງເນື້ອໃນໃນສ່ວນ head.

## ວິທີໃຊ້ງານ

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// SSG ຈະໃສ່ head tag ພຽງແຕ່ໃນໜ້າທີ່ມີສູດ ແລະ ຕາມການຕັ້ງຄ່າ site.nt math.font
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## ຄຸນສົມບັດ

- parse ແລະ ສົ່ງຄືນ expression ຊັ້ນນອກໂດຍອັດຕະໂນມັດ, ພ້ອມທັງຮັກສາ source code ຂອງສູດໄວ້ໃນ `<annotation encoding="application/x-tex">`
- ຮອງຮັບດັດຊະນີເທິງ-ລຸ່ມ, ໝູ່ເສດ, ຮາກ, ແມັດຣິກ, `cases`, `align`, ຕົວອັກສອນກຣີກ ແລະ ຕົວດຳເນີນການວິເຄາະ
- ເມື່ອ import module ຈະໂຫຼດ `18s@0.2.26/m.css` ແບບ dynamic ໂດຍອັດຕະໂນມັດ, ເວັບໄຊສາມາດ override ຜ່ານ `math.font` ໃນ `site.nt` ໄດ້, ໜ້າທີ່ບໍ່ມີສູດຈະບໍ່ມີ overhead ຂອງຟອນ ແລະ ສະກຣິບເລີຍ

## ພາຣາມິເຕີ ແລະ ສິ່ງທີ່ export

- ໂດຍ default ຈະ export `mathml(tex, block = false)`: `tex` ແມ່ນ source code ຂອງ LaTeX, ຖ້າ `block` ເປັນ true ຈະເພີ່ມ `display="block"`, ສົ່ງຄືນ MathML string ແບບ native.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: ໃສ່ font stylesheet ແລະ ກົດການຈັດແຈງພື້ນຖານເຂົ້າໃນ document, ຖ້າບໍ່ມີ `doc` ຈະສົ່ງຄືນ `false`. ການໃສ່ຄັ້ງທຳອິດຈະສົ່ງຄືນ `true`, ຖ້າມີຢູ່ແລ້ວ ຫຼື ມີ stylesheet ທີ່ມີເນື້ອໃນດຽວກັນຢູ່ແລ້ວຈະສົ່ງຄືນ `false`. ການສົ່ງ `css_url` ທີ່ແຕກຕ່າງຈະ update ທີ່ຢູ່ຂອງ link ທີ່ມີຢູ່ແລ້ວ.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: ສ້າງ `<link data-webc-math>` ແລະ inline `<style data-webc-math>` string ສຳລັບໃຊ້ໃນ head ຂອງໜ້າ static.
- Export ຄ່າຄົງທີ່ `MATH_CSS`, `MATH_CSS_URL` ແລະ `MATH_FONT_FAMILY`, ຕັ້ງໃຫ້ກົດການຈັດແຈງພື້ນຖານ, ທີ່ຢູ່ຟອນ default ແລະ ຊື່ຊຸດຟອນ `m` ຕາມລຳດັບ.
