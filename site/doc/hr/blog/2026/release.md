---
Objava WebC SSG-a i Markdown mehanizma bez regularnih izraza
date: 2026-12-06T12:00:00Z
---

# Objava WebC SSG-a i Markdown mehanizma bez regularnih izraza

Danas službeno uvodimo statički mehanizam za skup stranica `@webc.site/site` te vlastitu pipeline za renderiranje Markdowna/MathML-a zasnovanu na stanjskom stroju bez regularnih izraza.

## Ovaj nadogradnja arhitekture

- Declarativna `site.nt` konfiguracija pokreće izgradnju višeznačnih statičkih HTML stranica, stubičnih stranica za prijelaz jezika (`< 1.5KB`) te izlaz Sitemapa/RSS-a
- Stanjski stroj na razini znakova parsira CommonMark, GFM tablice, popise zadataka, GitHub Alert te prepoznaje formule u obliku `$...$` / `$$...$$`
- Automatski generira komplet ikona RealFavicon (predmemorija `.favicon.hash` izbjegava ponovnu rasterizaciju) te višeznačne RSS pretplate po kanalima na temelju `history.csv`
- Odzivne komponente gornje navigacije `ui/Side` i `ui/NavMenu`, koje istodobno podržavaju izravno izbacivanje poveznica za SEO i gestualnu interakciju izvlačenja ladicom na mobilnim uređajima
