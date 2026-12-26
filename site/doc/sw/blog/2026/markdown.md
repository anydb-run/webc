---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Muundo wa Mashine ya Hali Bila Regex kwa Markdown na MathML Inayohitajika

Ili kudhibiti ukubwa wa kifurushi cha skrini ya kwanza na kuondoa gharama ya kurudi nyuma ya regex ngumu, tunatekeleza uchanganuzi kabisa katika `ui/markdown` ukitokana na mashine ya hali ya msimbo wa herufi, na tunapakia `ui/math` kwa kuchelewa inapohitajika tu pale kuna fomula.

## Mchakato Mkuu

1. Kuskeni mstari wa kwanza na kuondoa jozi za ufunguo-thamani za Frontmatter, huku ukihifadhi kichwa na metadeta ya tarehe ya hati asili
2. Mashine ya hali ya kiwango cha kipande hutambua vichwa, meza za GFM, orodha za kazi, Tahadhia za GitHub na vipande vya fomula vya `$$...$$`
3. Kuskeni ndani ya mstari hutambua misimbo ya backtick, viungo, usisitizaji na fomula za ndani za `$...$`, kisha hutolea alama ya `has_math`
4. Baada ya kusafisha na kuchuja kwa usalama lebo hatari na sifa za itifaki katika XSS, ingiza `ui/math` kadiri inavyohitajika ili kupakia kwa dinamikki hoja ya mtindo wa herufi za hisabati ya `18s` (inaweza kusanidiwa katika `math.font` ya `site.nt`)
