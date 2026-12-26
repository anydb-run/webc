---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Erregularrik gabeko estatu-makinaren Markdowna eta behar-erabilera MathML diseinua

Lehen pantailako paketearen tamaina kontrolatzeko eta erregular konplexuen atzera-joeraren kostua ezabatzeko, `ui/markdown`-en karaktere-kodeko estatu-makinen oinarri erabat gauzatu dugu analisia, eta formulak existitzen direnean `ui/math` behar-erabilerako eta atzeratutako karga erabiltzen dugu.

## Prozesu kate nagusia

1. Lehen lerroaren eskaneatzea eta Frontmatter-eko giltza-balioen kendzea, jatorrizko dokumentuaren izenburuaren eta dataren metadatua gordetzeko
2. Bloke-mailako estatu-makinak izenburuak, GFM taulak, zeregin-zerrendak, GitHub Alert-ak eta `$$...$$` formula-blokeak identifikatzen ditu
3. Lerro barruko eskaneatzeak atzapar bikoitzeko kodea, estekak, azpimarratzeak eta `$...$` lerro barruko formulak identifikatzen ditu, eta `has_math` marka irten
4. XSS-aren segurtasunaren arabera etiketa eta protokolo-ezaugarri arriskutsuak garbitu eta iragazi ondoren, behar den moduan sartu `ui/math` moduluaren bidez `18s` matematikaren letra-tipoaren estilo-orria dinamikoki kargatzeko (`site.nt` fitxategiko `math.font` konfigurazioan egon daiteke)
