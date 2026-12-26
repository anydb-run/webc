---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG un nulles regulārās izteiksmes Markdown dzinēja izlaišana

Šodien mēs oficiāli ieviešam `@webc.site/site` statisko vietņu kopas dzinēju un pašu izstrādāto nulles regulārās izteiksmes stāvokļu automāta Markdown / MathML atveides cauruli.

## Šī arhitektūras jaunināšana

- Deklaratīva `site.nt` konfigurācija vada daudzvalodu statisko HTML būvēšanu, valodu pārslēgšanas starplapu (`< 1.5KB`) un Sitemap / RSS izvadi
- Tīru simbolu stāvokļu automāts parsē CommonMark, GFM tabulas, uzdevumu sarakstus, GitHub Alert un `$...$` / `$$...$$` formulu noteikšanu
- Automātiski ģenerējiet pilnu RealFavicon ikonu komplektu (iekasējiet ikonu kopsavilkumu, izlaižot atkārtotu rasterizāciju) un vairākvalodu, pēc kanāliem sadalītu RSS abonējumus, pamatojoties uz `history.csv`
- Adaptīvas augšējās navigācijas komponentes `ui/Side` un `ui/NavMenu`, kas apvieno SEO tiešo saišu izvadi un mobilās ierīces žestu atvilktnes mijiedarbību
