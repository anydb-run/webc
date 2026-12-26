---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Dealbhadh Markdown le inneal-staid gun reul-riaghailtean agus MathML a rèir feum

Gus meud a' phacaid aig a' chiad sgrìn a smachdachadh agus cosgais ais-tharraing nan reul-riaghailtean iom-fhillte a thoirt air falbh, tha sinn a' cur mìneachadh an gnìomh gu tur stèidhichte air inneal-staid charactaran-còd ann an `ui/markdown`, agus nuair a tha foirmlean ann, tha sinn a' luchdachadh `ui/math` gu dàilichte a rèir feum.

## Prìomh shreath-obrach

1. Sgrìonadh a' chiad loidhne agus toirt air falbh phàirtean iuchair-luach Frontmatter, a' gleidheadh tiotal an sgrìobhainn thùsail agus mheadhanachd an ceann-latha
2. Inneal-staid aig ìre bloca airson tiotalan, tablaidean GFM, liostaichean gnothaichean, GitHub Alert agus blocaichean foirmle `$$...$$` aithneachadh
3. Sgrìonadh loidhne airson còd ann an cianan, ceanglaichean, cuideamachadh agus foirmlean loidhne `$...$` aithneachadh, agus comharra `has_math` a thoirt a-mach
4. An dèidh tagaichean cunnartach agus feartan pròtacail a ghlanadh agus a sgrios airson tèarainteachd XSS, cuir a-steach `ui/math` mar a dh’fheumar gus clàr-stoidhle teacsa-matemataigeach `18s` a luchdadh gu dinimigeach (faodar seo a rèiteachadh ann am `math.font` ann an `site.nt`)
