---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Regulaaravaldusteta olekumasina Markdown ja vajaduspõhine MathML-i disain

Esimese ekraani pakendi suuruse kontrollimiseks ja keerukate regulaaravaldite tagasijooksu kulu kõrvaldamiseks rakendame `ui/markdown`-is täielikult märgikoodipõhise olekumasinaga analüüsi ning laadime valemite esinemisel `ui/math`-i vajaduse korral viivitusega.

## Põhiline töövoog

1. Esimese rea skaneerimine ja Frontmatteri võtm-väärtuspaaride eemaldamine, säilitades algse dokumendi pealkirja ja kuupäeva metaandmed
2. Plokkide tasandi olekumasin tuvastab pealkirjad, GFM-tabelid, ülesannelistid, GitHubi hoiatused ja `$$...$$` valemiplokid
3. Reasisene skaneerimine tuvastab tagakomaga koodi, lingid, rõhutused ja `$...$` rea-sisesed valemid ning väljastab märgi `has_math`
4. XSS-i turvalisuse tagamiseks puhastage ja filtreerige ohtlikud sildid ning protokolliatribuudid ning laadige vajaduse korral `ui/math` abil dünaamiliselt `18s` matemaatilise fondi stiilileht (seda saab konfigureerida faili `site.nt` parameetriga `math.font`)
