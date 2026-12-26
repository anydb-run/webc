---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Disseny d'una màquina d'estats sense expressions regulars per a Markdown i MathML sota demanda

Per controlar la mida del paquet de la primera pantalla i eliminar el cost de retrocés de les expressions regulars complexes, a `ui/markdown` implementem l'anàlisi completament basada en una màquina d'estats de codis de caràcters i, quan hi ha fórmules, carreguem `ui/math` de manera diferida sota demanda.

## Pipeline principal

1. Escaneig de la primera línia i extracció de les claus i valors del Frontmatter, conservant el títol del document original i les metadates de data
2. La màquina d'estats a nivell de bloc identifica títols, taules GFM, llistes de tasques, alertes de GitHub i blocs de fórmules `$$...$$`
3. L'escaneig a nivell de línia identifica codi entre cometes inverses, enllaços, èmfasi i fórmules en línia `$...$`, i genera l'etiqueta `has_math`
4. Després de netejar i filtrar de manera segura les etiquetes i propietats de protocol perilloses en XSS, introduïu `ui/math` segons calgui per carregar dinàmicament la fulla d'estils de la tipografia matemàtica `18s` (es pot configurar a `math.font` dins de `site.nt`)
