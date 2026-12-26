---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# WebC SSG:n ja nollareguläärisen Markdown-moottorin julkaisu

Tänään otamme virallisesti käyttöön `@webc.site/site` -staattisten sivustojen moottorin sekä itse kehittämämme nollareguläärisen tilakonepohjaisen Markdown- / MathML-renderointiputken.

## Tämänkertainen arkkitehtuuriuudistus

- Declaratiivinen `site.nt`-konfiguraatio ohjaa monikielisten staattisten HTML-tiedostojen rakentamista, kielten välisiä siirtymäpohjasivuja (`< 1.5KB`) sekä Sitemap- / RSS-lähtöjä.
- Puhdas merkkikohtainen tilakone tulkitssee CommonMarkin, GFM-taulukot, tehtäväluettelot, GitHub Alert -elementit sekä `$...$`- / `$$...$$`-kaavojen tunnistamisen.
- Automaattisesti generoidaan RealFavicon-ikonikokoelma (välimuistin ikonitiivistelmä, toistuvien rasterointien ohitus) ja `history.csv`:hön perustuvat monikieliset, kanavittain erotellut RSS-tilaukset
- Responsiiviset yläpalkin navigointikomponentit `ui/Side` ja `ui/NavMenu` tukevat sekä SEO:n kannalta suoraan tuotettuja linkkejä että mobiililaitteiden sormiliikepohjaista vetolaatikkovuorovaikutusta.
