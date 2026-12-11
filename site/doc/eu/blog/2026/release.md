---
title: WebC SSG eta erregularrik gabeko Markdown motorraren kaleratzea
date: 2026-12-06T12:00:00Z
---

# WebC SSG eta erregularrik gabeko Markdown motorraren kaleratzea

Gaur ofizialki aurkezten dugu `@webc.site/site` estatiko-webguneko motorra eta geuk barne garatutako erregularrik gabeko estatuen makinazko Markdown / MathML errendatze-pipelinea.

## Oraingo arkitektura-eguneratzea

- Deklaraziodun `site.nt` konfigurazioak hizkuntza anitzeko HTML estatikoen eraikuntza bultzatzen du, hizkuntza-aldapetarako orri estubak (`< 1.5KB`) eta Sitemap / RSS irteerak barne.
- Karaktere hutsezko estatuen makinak CommonMark, GFM taulak, zeregin-zerrendak, GitHub Alert oharrak eta `$...$` / `$$...$$` formula-detekzioa procesatzen ditu.
- RealFavicon ikono-sorta osoa automatikoki sortzen du (`.favicon.hash` cacheak rasterizazio bikoitza saihesten du), eta `history.csv`-an oinarritutako hizkuntza anitzeko kanaleko RSS harpidetzak ere.
- Goiko nabigazioaren osagai erantzuleak, `ui/Side` eta `ui/NavMenu`, SEO-rako esteka zuzenak eta mugikorretako hatz-tira interakzioa batera eskaintzen dituzte.
