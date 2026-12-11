---
Ontwerp: regex-vrije toestandsmachine voor Markdown en on-demand MathML
date: 2026-12-02T10:00:00Z
---

# Ontwerp: regex-vrije toestandsmachine voor Markdown en on-demand MathML

Om de pakketgrootte van het eerste scherm te beperken en de backtracking-overhead van complexe reguliere expressies te elimineren, hebben we in `ui/markdown` een parser geïmplementeerd die volledig op een tekencode-toestandsmachine is gebaseerd; wanneer er formules aanwezig zijn, wordt `ui/math` on-demand en vertraagd geladen.

## Kernpipeline

1. Scannen van de eerste regel en verwijderen van key/value-paren uit de frontmatter, waarbij de oorspronkelijke documenttitel en datummetadata behouden blijven
2. De blockniveau-toestandsmachine herkent koppen, GFM-tabellen, takenlijsten, GitHub Alerts en `$$...$$`-formuleblokken
3. De inline-scanner herkent backtick-code, links, nadruk en `$...$`-inlineformules en geeft een `has_math`-markering uit
4. Na XSS-veiligheidssanitatie die gevaarlijke tags en protocolattributen filtert, worden `ui/math` en het zelfgehoste `math.woff2`-lettertype on-demand geïntroduceerd
