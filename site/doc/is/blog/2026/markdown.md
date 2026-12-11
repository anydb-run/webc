---
title: Ástandavél án reglulegra mynda fyrir Markdown og MathML að þörfum
date: 2026-12-02T10:00:00Z
---

# Ástandavél án reglulegra mynda fyrir Markdown og MathML að þörfum

Til að takmarka stærð vörupsols fyrir fyrstu skjá og fjarlægja aukaálagið sem stafar af bakspori flókinna reglulegra mynda, útfærum við greininguna í `ui/markdown` alfarið á ástandavél byggðri á stafakóðum og holum seint `ui/math` að þörfum þegar jöfnur eru til staðar.

## Kjarnavinnslulína

1. Skrun á fyrstu línu og fjarlægð lykil-gildi-gagna úr Frontmatter, en titill og dagsetningargögn skjalsins eru varðveitt.
2. Ástandavélin á blokkastigi greinir fyrirsagnir, GFM-töflur, verkefnalista, GitHub-viðvörunar og formúlublokkir á forminu `$$...$$`.
3. Skrun á hverri línu greinir kóða í bakáttum, tengla, áherslu og innlínuformúlur á forminu `$...$`, og gefur út merkinguna `has_math`.
4. Eftir að XSS-öryggishreinsun hefur síað út óöryggislegar merkingar og eiginleika með hættulegum samskiptareglum er `ui/math` innleitt að þörfum ásamt sjálfhýstu leturgerðinni `math.woff2`.
