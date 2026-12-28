---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Nulregula ŝtata maŝino por Markdown kaj laŭbezona MathML-desegno

Por regi la grandon de la unuekrana pakaĵo kaj forigi la retrospuran koston de kompleksaj regulaj esprimoj, ni en `ui/markdown` plene efektivigis la parsadon per znakokod-baza ŝtata maŝino, kaj kiam formuloj ekzistas, ni laŭbezone prokrastite ŝargas `ui/math`.

## Ĉefa prilaborlinio

1. Skanado de la unua linio kaj forigo de ŝlosil-valoroj en Frontmatter, konservante la originalan dokumentan titolon kaj datumajn metadatojn
2. Blok-nivela ŝtata maŝino identigas titolojn, GFM-tabulojn, tasklistojn, GitHub Alert-ojn kaj formuloblokojn `$$...$$`
3. Enlinia skanado identigas kodfragmentojn inter apikoj, ligilojn, emfazojn kaj enliniajn formulojn `$...$`, kaj eligas la markon `has_math`
4. Post sekura purigado kaj filtrado de danĝeraj etikedoj kaj protokolfaj ecoj kontraŭ XSS, laŭbezone enkonduku `ui/math` por dinamike ŝargi la matematikan tiparan stiltabulon `18s` (configurebla per `math.font` en `site.nt`)
