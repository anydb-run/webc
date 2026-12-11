---
title: Dearadh Mheaisín Stádais Neamh-Réigiúnach Markdown agus MathML ar Fhiach
date: 2026-12-02T10:00:00Z
---

# Dearadh Mheaisín Stádais Neamh-Réigiúnach Markdown agus MathML ar Fhiach

Chun toirt phacáiste an chéad scáileáin a rialú agus costas cúltarraingthe na réigiún chasta a bhaint amach, d'fhorbair muid an t-anailís go hiomlán bunaithe ar mheaisín stádais carachtairchóide in `ui/markdown`, agus lódáil muid `ui/math` go moill ar fhiach nuair a bhíonn foirmle ann.

## Príomhshlabhra

1. Scanadh na céad líne agus baint eochairluachanna Frontmatter, agus coinníonn sé teideal agus meiteashonraí dáta an bhun-údar
2. Meaisín stádais leibhéal-bloic a aithníonn teidil, táblaí GFM, liostaí tasc, rabhaidh GitHub agus bloic fhoirmle `$$...$$`
3. Scanadh líne-in a aithníonn cód aithriseoir, naisc, béim agus foirmle líne-in `$...$`, agus a thugann amach an clipe `has_math`
4. Tar éis glanadh sábháilteachta XSS chun clibeanna contúirteacha agus airíonna prótacail a scagadh, tugtar `ui/math` agus clónna `math.woff2` féin-óstaithe isteach ar fhiach
