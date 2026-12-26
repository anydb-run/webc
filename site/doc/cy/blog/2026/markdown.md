---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Dyluniad Markdown Peiriant Cyflwr Di-Rheolglun a MathML ar Alw

I reoli maint y pecyn sgrin gyntaf ac dileu cost ôl-ddychwelyd rheolglun cymhleth, rydym wedi gweithredu dadansoddiad yn `ui/markdown` yn llwyr ar sail peiriant cyflwr cod nodau, ac yn oedi llwytho `ui/math` ar alw pan fo fformiwlâu yn bresennol.

## Llinell Drefn Ganolog

1. Sganio'r llinell gyntaf a thynnu allweddi-gwerthoedd Frontmatter, gan gadw teitl y ddogfen wreiddiol a metaddata'r dyddiad
2. Mae peiriant cyflwr lefel bloc yn adnabod teitlau, tablau GFM, rhestrau tasgau, GitHub Alert a blociau fformiwlâu `$$...$$`
3. Mae sganio llinell-ganol yn adnabod cod mewn croes-odlennau, dolenni, pwysleisio a fformiwlâu llinell-ganol `$...$`, ac yn allbwnu'r nod `has_math`
4. Ar ôl glanhau a hidlo tagiau peryglus a phriodoleddau protocol yn ddiogel oherwydd XSS, mewnbynnwch `ui/math` yn ôl yr angen i lwytho'n ddeinamig ystod arddull ffontiau mathemateg `18s` (gellir ei gyflwyno yn y cyfluniad `math.font` yn `site.nt`)
