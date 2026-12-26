---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Návrh Markdownu se stavovým automatem bez regulárních výrazů a MathML na vyžádání

Abychom omezili velikost balíčku pro první vykreslení a odstranili režii zpětného vyhledávání u složitých regulárních výrazů, implementovali jsme v `ui/markdown` parser založený výhradně na stavovém automatu nad znakovými kódy a v případě výskytu vzorců odkládáme načtení `ui/math` na vyžádání.

## Hlavní zpracovatelský řetězec

1. Skenování prvního řádku a oddělení klíčových hodnot frontmatteru se zachováním původního názvu dokumentu a metadat data
2. Stavový automat na úrovni bloků rozpoznává nadpisy, tabulky GFM, seznamy úloh, GitHub Alert a bloky vzorců `$$...$$`
3. Průchod na úrovni řádků rozpoznává kód v zpětných apostrofech, odkazy, zvýraznění a řádkové vzorce `$...$` a vydává příznak `has_math`
4. Po bezpečnostním očištění a odfiltrování nebezpečných tagů a atributů protokolů v rámci XSS podle potřeby importujte `ui/math` pro dynamické načtení tabulky stylů matematického písma `18s` (lze nakonfigurovat v `math.font` souboru `site.nt`)
