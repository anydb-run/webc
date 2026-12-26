---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# Cyhoeddiad Peiriant WebC SSG a Markdown Heb Reolau Debyg

Heddiw rydym yn cyflwyno'n swyddogol y peiriant grŵp gwefannau sefydlog `@webc.site/site` a'r piblinell bwrw allan Markdown / MathML sy'n defnyddio peiriant cyflwr heb reolau debyg, wedi'i ddatblygu gan ni'n hunain.

## Uwchraddiad Bensaernïaeth Y Tro Hwn

- Mae'r gosodiad datganiadol `site.nt` yn gyrru adeiladu HTML sefydlog amlieithog, tudalennau stwf ar gyfer newid iaith (`< 1.5KB`) a allbynnu Sitemap / RSS
- Mae peiriant cyflwr cymeriadau pur yn dadansoddi CommonMark, tablau GFM, rhestrau tasgau, GitHub Alert a chanfod fformiwlâu `$...$` / `$$...$$`
- Cynhyrchu'n awtomatig y set lawn o eiconau RealFavicon (storio crynodeb eiconau yn y cysg, peidio â rastroi dyblyg) a thanysgrifion RSS amlieithog mewn sianeli seiliedig ar `history.csv`
- Mae'r elfennau llywio uchaf ymatebol `ui/Side` a `ui/NavMenu` yn cydbwyso allbynnu ddolen yn syth ar gyfer SEO a rhyngweithio ddysgl symudol ar gyfer dyfeisiau symudol
