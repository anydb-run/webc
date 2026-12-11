---
title: Regex-vapaa tilakone: Markdown ja tilauspohjainen MathML
date: 2026-12-02T10:00:00Z
---

# Regex-vapaa tilakone: Markdown ja tilauspohjainen MathML

Kontrolloimalla ensimmäisen näytön paketin koosta ja poistamalla monimutkaisten regulaalisten lausekkeiden takaisinkulutuskuormitus toteutamme `ui/markdown`-osiossa analyysin täysin merkkikoodeihin perustuvalla tilakoneella ja lataamme `ui/math`-osion viivästyksellä, kun dokumentissa esiintyy kaavoja.

## Ydinputkilinja

1. Ensimmäisen rivin skannaus ja frontmatter-avain-arvoparien irrottaminen; alkuperäisen dokumentin otsikon ja päivämäärän metatiedot säilytetään
2. Lohkotason tilakone tunnistaa otsikot, GFM-taulukot, tehtäväluettelot, GitHub-ilmoitukset ja `$$...$$`-kaavalohkot
3. Rivitason skannaus tunnistaa takakoukkuiset koodipätkät, linkit, korostukset ja `$...$`-rivikaavat sekä tuottaa `has_math`-merkin
4. Kun XSS-turvapuhdistus suodattaa vaaralliset tunnisteet ja protokollaominaisuudet, `ui/math`-osa ja itsehostattu `math.woff2`-fontti otetaan käyttöön tilauspohjaisesti
