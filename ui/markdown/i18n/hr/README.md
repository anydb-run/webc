# Markdown parser na temelju stanjskog stroja bez regularnih izraza

CommonMark / GFM / Frontmatter / Math Markdown parser i HTML kompajler implementiran čistim JS stanjskim strojem; ključni parsirajući kod ne koristi niti jedan regularni izraz, ugrađeno je izotropsko sigurnosno HTML filtriranje te se po potrebi dinamički uvozi `ui/math` za renderiranje formula.

## Upotreba

```js
import render, { mdBrief, mdOptions, parse, toHtml } from '@webc.site/ui/markdown.js'

const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

const ast = parse(md_text)
const opt = mdOptions().setStripH1(true).setPrefix('/zh/')
const sync_res = toHtml(md_text, opt)
const [h1_title, body] = mdBrief(md_text)
```

`render(md_text, opt)` i `toHtml(md_text, opt)` dijele opcije renderiranja. Svaki poziv `mdOptions()` stvara nezavisnu instancu.

- `setBreaks`, `setStripH1`, `setHeadingIds` i `setExtBlank` odgovaraju, redom, za prelom retka, uklanjanje naslova prve razine, generiranje ID-jeva naslova i otvaranje vanjskih veza u novom pro@README.md/lo/ljjpqH3Jv5T9yjr_DV6dfg
- `setPrefix(href_prefix, src_prefix = '')` ຕັ້ງ prefix ຂອງລິນໄຟ ແລະ resource ເທື່ອດຽວ, ເມື່ອ resource prefix ເປັນຫວ່າງ ຈະນຳໃຊ້ prefix ຂອງລິນໄຟ.
- `setHrefResolve(resolve)` ຕັ້ງຄ່າຟັງຊັນແກ້ໄຂລິ້ງທີ່ກຳນົດເອງ, ມີລັກສະນະເຊັນແມ່ນ `resolve(raw, is_img)`, `is_img` ໃຊ້ແຍກແຈກທີ່ຢູ່ຂອງຮູບພາບ. ເມື່ອຄ່າທີ່ສົ່ງຄືນບໍ່ແມ່ນສາຍວ່າງຈະຖືກນຳໃຊ້ກ່ອນ, ເມື່ອຄ່າທີ່ສົ່ງຄືນເປັນຄ່າວ່າງຈະກັບໄປໃຊ້ການຕໍ່ເພີ່ມດ້ວຍຄ່າເລີ່ມຕົ້ນ.
- `setMathRender(render)` ໃສ່ຟັງຊັນການແຕ້ມສູດ, ມີລັກສະນະເຊັນເປັນ `render(tex, display)`, ເມື່ອ `display` ເປັນຈິງຈະແຕ້ມສູດແບບ block. ຖ້າບໍ່ລະບຸຈະສົ່ງຄືນ MathML ແບບປົກກະຕິ.
- `setMathFont(url)` ກຳນົດສະໄຕລ໌ຟອນທີ່ຈະໂຫຼດໃນເວລາແຣນເດີແບບອະສິງຄຣົນ, ຂໍ້ຄວາມວ່າງຈະປິດການໂຫຼດ.
- `parse(md_text = '')` ສົ່ງຄືນຄ່າ AST ໃນລະດັບບລັອກ, `meta` ແລະ `has_math`. `mdBrief(md_text = '')` ສົ່ງຄືນຄ່າ `[title, body, meta]`. `render(md_text = '', opt?)` ແລະ `toHtml(md_text = '', opt?)` ສົ່ງຄືນຄ່າ `{ html, title, desc, toc_li, meta, has_math }`.

## ຄຸນສົມບັດ

- state machine ແບບໃຊ້ແຕ່ character ລ້ວນໆ ໂດຍບໍ່ໃຊ້ regular expression, ສາມາດໃຊ້ງານໄດ້ທັງໃນ browser, Node ແລະ Bun
- Podržava Frontmatter (prepoznaje isključivo `tag`, `date`, `author` i `publish`; svi su opcionalni; `tag` podržava zapis `#a #b` ili listu; stranice s oznakom `publish: false` u razvojnom načinu pregledavaju se kao skice, a u produkcijskoj izgradnji preskaču se; naslov se uzima samo iz prvog H1 zaglavlja), GFM tablice, kućice za zadatak, GitHub Alert blokove za citiranje i TOC sidra za naslove
- ມີໂຕກອງກັນ XSS ແບບ state machine ໃນຕົວ (ບລັອກ `javascript:`, `vbscript:`, `data:` ທີ່ບໍ່ແມ່ນຮູບພາບ ແລະ tag/event ທີ່ອັນຕະລາຍ)
- ຈຳແນກລະຫວ່າງລາຄາ `$100` ກັບສູດຄະນິດສາດແບບ inline `$E=mc^2$` / `$$...$$` ໂດຍອັດຕະໂນມັດ, ແລະ import `../math/_.js` ແບບໄດນາມິກຕາມຄວາມຈຳເປັນ
