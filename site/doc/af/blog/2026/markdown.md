---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Nulreguliere-toestandsmasjien-Markdown en MathML-naar-behoefte-ontwerp

Om die grootte van die eerste-skerm-pakket te beheer en die terugspoelkoste van komplekse reguliere uitdrukkings uit te skakel, implementeer ons die ontleding in `ui/markdown` volledig op grond van 'n karakterkode-toestandsmasjien, en laai ons `ui/math` na behoefte vertraag wanneer formules voorkom.

## Kernverwerkingsstroom

1. Die eerste reël word gesken en Frontmatter-sleutel-waarde-pare word verwyder, terwyl die oorspronklike dokumenttitel en datummetagegeens behoue bly.
2. Die blokgebaseerde toestandsmasjien herken koppe, GFM-tabelle, taaklyste, GitHub-waarskuwings en `$$...$$`-formuleblokke.
3. Die binnelynse skandering herken kode tussen terugkante, skakels, beklemtonings en `$...$`-binnelynse formules, en lewer die `has_math`-merker.
4. Nadat gevaarlike etikette en protokol-eienskappe veilig met XSS skoongemaak en gefiltreer is, kan `ui/math` na behoefte ingevoer word om die `18s`-wiskundige lettertipeblaaistyl dinamies te laai (kan in `math.font` binne `site.nt` gekonfigureer word)
