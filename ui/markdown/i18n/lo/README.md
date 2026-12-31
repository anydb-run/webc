# ໂຕແຍກວິເຄາະ Markdown ແບບ state machine ທີ່ບໍ່ໃຊ້ regular expression

ໂຕແຍກວິເຄາະ CommonMark / GFM / Frontmatter / Math Markdown ແລະ ໂຕປ່ຽນເປັນ HTML ທີ່ສ້າງຂຶ້ນດ້ວຍ state machine ໃນ JS ລ້ວນໆ, ໂດຍສ່ວນໃຈກາງຂອງການແຍກວິເຄາະບໍ່ໃຊ້ regular expression ເລີຍ, ມີໂຕກອງກັນ HTML ແບບ isomorphic ໃນຕົວ ແລະ ຈະ import `ui/math` ແບບໄດນາມິກຕາມຄວາມຈຳເປັນເພື່ອແຕ້ມສູດຄະນິດສາດ

## ວິທີໃຊ້ງານ

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` ແລະ `toHtml(md_text, opt)` ໃຊ້ຕົວເລືອກການ render ຮ່ວມກັນ. ແຕ່ລະຄັ້ງທີ່ເອີຣະໂຈດ `mdOptions()` ຈະສ້າງ instance ທີ່ເປັນເອກະລາກ.

- `setBreaks`, `setStripH1`, `setHeadingIds`, `setExtBlank` ຄວບຄຸມການປ່ຽນເສັ້ນ, ການລຶບຫົວຂໍ້ລະດັບ 1, ການສ້າງ ID ຂອງຫົວຂໍ້ ແລະ ການເປີດລິນໄຟພາຍນອກໃນນະຕະຫາບໃໝ່ ແຍກກັນ.
- `setPrefix(href_prefix, src_prefix = '')` ຕັ້ງ prefix ຂອງລິນໄຟ ແລະ resource ເທື່ອດຽວ, ເມື່ອ resource prefix ເປັນຫວ່າງ ຈະນຳໃຊ້ prefix ຂອງລິນໄຟ.
- `setHrefResolve(resolve)` ຕັ້ງຄ່າຟັງຊັນແກ້ໄຂລິ້ງທີ່ກຳນົດເອງ, ມີລັກສະນະເຊັນແມ່ນ `resolve(raw, is_img)`, `is_img` ໃຊ້ແຍກແຈກທີ່ຢູ່ຂອງຮູບພາບ. ເມື່ອຄ່າທີ່ສົ່ງຄືນບໍ່ແມ່ນສາຍວ່າງຈະຖືກນຳໃຊ້ກ່ອນ, ເມື່ອຄ່າທີ່ສົ່ງຄືນເປັນຄ່າວ່າງຈະກັບໄປໃຊ້ການຕໍ່ເພີ່ມດ້ວຍຄ່າເລີ່ມຕົ້ນ.
- `setMathRender(render)` ໃສ່ຟັງຊັນການແຕ້ມສູດ, ມີລັກສະນະເຊັນເປັນ `render(tex, display)`, ເມື່ອ `display` ເປັນຈິງຈະແຕ້ມສູດແບບ block. ຖ້າບໍ່ລະບຸຈະສົ່ງຄືນ MathML ແບບປົກກະຕິ.
- `setMathFont(url)` ກຳນົດສະໄຕລ໌ຟອນທີ່ຈະໂຫຼດໃນເວລາແຣນເດີແບບອະສິງຄຣົນ, ຂໍ້ຄວາມວ່າງຈະປິດການໂຫຼດ.
- `parse(md_text = '')` ສົ່ງຄືນຄ່າ AST ໃນລະດັບບລັອກ, `meta` ແລະ `has_math`. `mdBrief(md_text = '')` ສົ່ງຄືນຄ່າ `[title, body, meta]`. `render(md_text = '', opt?)` ແລະ `toHtml(md_text = '', opt?)` ສົ່ງຄືນຄ່າ `{ html, title, desc, toc_li, meta, has_math }`.

## ຄຸນສົມບັດ

- state machine ແບບໃຊ້ແຕ່ character ລ້ວນໆ ໂດຍບໍ່ໃຊ້ regular expression, ສາມາດໃຊ້ງານໄດ້ທັງໃນ browser, Node ແລະ Bun
- ຮອງຮັບ Frontmatter (ຮັບຟ້າງແຕ່ `tag`, `date`, `author`, `publish`, ທັງໝົດສາມາດປະເຊີນໄດ້; `tag` ຮອງຮັບ `#a #b` ຫຼື ຮູບແບບລາຍການ; ໜ້າທີ່ປ້າຍ `publish: false` ຈະສະແດງແບບກະກຣາດໃນໂໝດພັດທະນາ ແລະ ຍົກເວັ້ນໃນການສ້າງເວີຊັນສະຫຼະ; ຫົວຂໍ້ໃຊ້ພຽງ H1 ທີ່ມາກ່ອນ), ຕາຕະລາງ GFM, ຕົວເລືອກທຳການ, ບລັອກນຳມາ GitHub Alert, TOC ໂຊລັກຫົວຂໍ້
- ມີໂຕກອງກັນ XSS ແບບ state machine ໃນຕົວ (ບລັອກ `javascript:`, `vbscript:`, `data:` ທີ່ບໍ່ແມ່ນຮູບພາບ ແລະ tag/event ທີ່ອັນຕະລາຍ)
- ຈຳແນກລະຫວ່າງລາຄາ `$100` ກັບສູດຄະນິດສາດແບບ inline `$E=mc^2$` / `$$...$$` ໂດຍອັດຕະໂນມັດ, ແລະ import `../math/_.js` ແບບໄດນາມິກຕາມຄວາມຈຳເປັນ
