---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Sêwirana Markdown-a Bi Makîneya Rewşê ya Bê-Regex û MathML-a Li Gorî Pêdiviyê

Ji bo kontrolkirina mezinahiya pakêta ekranê yê pêşîn û rakirina lêçûna vegera paşîn a regexên tevlihev, me di `ui/markdown` de analîzê bi temamî li ser makîneyeke rewşê ya kodên karaktera pêk anî; dema ku formûl hebin jî, `ui/math` li gorî pêdiviyê bi derengî bar dikin.

## Rêçêza Sereke

1. Skankirina rêza pêşîn û derxistina hêmanên key-value yên Frontmatter, bi parastina sernavê belgeya orîjînal û metadayên dîrokê
2. Makîneya rewşê ya asta blokan sernavan, tabloyên GFM, lîsteyên erkê, GitHub Alert û blokeyên formûlê yên `$$...$$` nas dike
3. Skankirina hunerdarî kodên backtick, girêdan, tekezandin û formûlên hunerdarî yên `$...$` nas dike û nîşana `has_math` derdixe
4. Piştî paqijkirin û parastina ewlehiyê ya XSS ji bo nîşanên xeternak û taybetmendiyên protokolê, li gorî pêdiviyê `ui/math` bide destpêkirin da ku şêwaza pirtûka matematîkê ya `18s` bi awayekî dînamîk bar bike (ev dikare di `site.nt` de di konfîgurasyona `math.font` de were kirin)
