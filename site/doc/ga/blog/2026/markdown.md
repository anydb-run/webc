---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Dearadh Mheaisín Stádais Neamh-Réigiúnach Markdown agus MathML ar Fhiach

Chun toirt phacáiste an chéad scáileáin a rialú agus costas cúltarraingthe na réigiún chasta a bhaint amach, d'fhorbair muid an t-anailís go hiomlán bunaithe ar mheaisín stádais carachtairchóide in `ui/markdown`, agus lódáil muid `ui/math` go moill ar fhiach nuair a bhíonn foirmle ann.

## Príomhshlabhra

1. Scanadh na céad líne agus baint eochairluachanna Frontmatter, agus coinníonn sé teideal agus meiteashonraí dáta an bhun-údar
2. Meaisín stádais leibhéal-bloic a aithníonn teidil, táblaí GFM, liostaí tasc, rabhaidh GitHub agus bloic fhoirmle `$$...$$`
3. Scanadh líne-in a aithníonn cód aithriseoir, naisc, béim agus foirmle líne-in `$...$`, agus a thugann amach an clipe `has_math`
4. Tar éis clóscríobh slándála XSS a dhéanamh chun clibeanna agus airíonna prótacail contúirteacha a scagadh, cuir `ui/math` isteach de réir mar is gá chun stíleanna cló matamaitice `18s` a luchtú go dinimiciúil (is féidir é seo a chumrú in `math.font` i `site.nt`)
