---
title: WebC SSG i Markdown engine bez regularnih izraza objavljeni
date: 2026-12-06T12:00:00Z
---

# WebC SSG i Markdown engine bez regularnih izraza objavljeni

Danas zvanično predstavljamo mehanizam `@webc.site/site` za statičke sajtove i sopstveni pipeline za renderovanje Markdown / MathML zasnovan na konačnom automatu bez regularnih izraza.

## Arhitektonska nadogradnja

- Deklarativna `site.nt` konfiguracija pokreće višezječnu statičku HTML izgradnju, stubne stranice za prebacivanje jezika (`< 1.5KB`) i izlaz Sitemap / RSS
- Konačni automat na nivou karaktera parsira CommonMark, GFM tabele, liste zadataka, GitHub Alert i detektuje formule `$...$` / `$$...$$`
- Automatski generiše komplet ikona RealFavicon (keš `.favicon.hash` preskače ponovnu rasterizaciju) i višezječne RSS pretplate po kanalima zasnovane na `history.csv`
- Responzivne komponente gornje navigacije `ui/Side` i `ui/NavMenu`, koje obezbeđuju i SEO linkove na direktnom izlazu i interakciju gestuirane ladice na mobilnim uređajima
