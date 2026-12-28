---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG og Markdown-vélin án reglulegra mynstra gefin út

Í dag kynnum við formlega `@webc.site/site` staðbundna vefsvæðasamstæðuvélina og okkar eigin stöðuvél án reglulegra mynstra fyrir Markdown / MathML vinnslulínu.

## Þessi uppbyggingaruppfærsla

- Yfirlýsingarstýrð `site.nt`-stilling rekur uppbyggingu staðbundinna HTML-síðna á mörgum tungumálum, gervingarsíður fyrir tungumálaskipti (`< 1.5KB`) og úttak á vefskráum og RSS-flæðum
- Hrein táknastöðuvél greinir CommonMark, GFM-töflur, verkefnalista, GitHub-viðvörunar og skynji formúlur í `$...$` / `$$...$$`
- Sjálfvirkt framleiða allt RealFavicon-merkjasetið (geyma samantekt merkjanna í skyndiminni, sleppa endurtekinni rósstrun) og fjöltyngdar RSS-áskriftir eftir rásum bygðar á `history.csv`
- Viðbragðsvæn efstihliðarstýri `ui/Side` og `ui/NavMenu`, sem styðja bæði SEO-bein tengil og handahreyfingar í skúffu fyrir farsíma
