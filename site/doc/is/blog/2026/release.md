---
title: WebC SSG og Markdown-vélin án reglulegra mynstra gefin út
date: 2026-12-06T12:00:00Z
---

# WebC SSG og Markdown-vélin án reglulegra mynstra gefin út

Í dag kynnum við formlega `@webc.site/site` staðbundna vefsvæðasamstæðuvélina og okkar eigin stöðuvél án reglulegra mynstra fyrir Markdown / MathML vinnslulínu.

## Þessi uppbyggingaruppfærsla

- Yfirlýsingarstýrð `site.nt`-stilling rekur uppbyggingu staðbundinna HTML-síðna á mörgum tungumálum, gervingarsíður fyrir tungumálaskipti (`< 1.5KB`) og úttak á vefskráum og RSS-flæðum
- Hrein táknastöðuvél greinir CommonMark, GFM-töflur, verkefnalista, GitHub-viðvörunar og skynji formúlur í `$...$` / `$$...$$`
- Myndar sjálfkrafa allan RealFavicon-merkjafylginn (`.favicon.hash`-geymsla sleppur endurtekinni rásun) og margtungumála RSS-áskriftir eftir rásum á grundvelli `history.csv`
- Viðbragðsvæn efstihliðarstýri `ui/Side` og `ui/NavMenu`, sem styðja bæði SEO-bein tengil og handahreyfingar í skúffu fyrir farsíma
