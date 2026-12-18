# ໂຕແຍກວິເຄາະ Markdown ແບບ state machine ທີ່ບໍ່ໃຊ້ regular expression

ໂຕແຍກວິເຄາະ CommonMark / GFM / Frontmatter / Math Markdown ແລະ ໂຕປ່ຽນເປັນ HTML ທີ່ສ້າງຂຶ້ນດ້ວຍ state machine ໃນ JS ລ້ວນໆ, ໂດຍສ່ວນໃຈກາງຂອງການແຍກວິເຄາະບໍ່ໃຊ້ regular expression ເລີຍ, ມີໂຕກອງກັນ HTML ແບບ isomorphic ໃນຕົວ ແລະ ຈະ import `ui/math` ແບບໄດນາມິກຕາມຄວາມຈຳເປັນເພື່ອແຕ້ມສູດຄະນິດສາດ

## ວິທີໃຊ້ງານ

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// ການແຕ້ມຜົນແບບ asynchronous: ຈະ load ui/math ແລະ ຟອນ WOFF2 ແບບໄດນາມິກກໍ່ຕໍ່ເມື່ອກວດພົບສູດຄະນິດສາດ
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// ການແຍກວິເຄາະ ແລະ ແຕ້ມຜົນແບບ synchronous
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## ຄຸນສົມບັດ

- state machine ແບບໃຊ້ແຕ່ character ລ້ວນໆ ໂດຍບໍ່ໃຊ້ regular expression, ສາມາດໃຊ້ງານໄດ້ທັງໃນ browser, Node ແລະ Bun
- ຮອງຮັບ Frontmatter (ຮັບຮູ້ພຽງ `tag`, `date`, `author`, `publish` ເທົ່ານັ້ນ, ທັງໝົດສາມາດລະເລີຍໄດ້; `tag: #a #b` ຫຼື ໃຊ້ຮູບແບບລິສຕ໌, ໜ້າທີ່ມີ `publish: false` ຈະຖືກຂ້າມໂດຍກົງໃນຂະບວນການສ້າງ, ຫົວຂໍ້ຈະເອົາພຽງ H1 ອັນທຳອິດ), ແຖວ GFM, ກ່ອງກຳກັບວ່າງານ, ກ່ອນອ້າງອີງ GitHub Alert, TOC ຈຸດຍອດຫົວຂໍ້
- ມີໂຕກອງກັນ XSS ແບບ state machine ໃນຕົວ (ບລັອກ `javascript:`, `vbscript:`, `data:` ທີ່ບໍ່ແມ່ນຮູບພາບ ແລະ tag/event ທີ່ອັນຕະລາຍ)
- ຈຳແນກລະຫວ່າງລາຄາ `$100` ກັບສູດຄະນິດສາດແບບ inline `$E=mc^2$` / `$$...$$` ໂດຍອັດຕະໂນມັດ, ແລະ import `../math/_.js` ແບບໄດນາມິກຕາມຄວາມຈຳເປັນ
