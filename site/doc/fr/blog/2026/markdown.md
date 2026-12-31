---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Conception d'une machine à états sans regex pour Markdown et MathML à la demande

Afin de maîtriser le poids du bundle au premier rendu et d'éliminer le coût de backtracking des regex complexes, nous implémentons l'analyseur entièrement sur la base d'une machine à états par code caractère dans `ui/markdown` et chargeons `ui/math` de manière différée uniquement en présence de formules.

## Pipeline principal

1. Scan de la première ligne et extraction des paires clé-valeur du Frontmatter, en conservant le titre et les métadonnées de date du document d'origine
2. La machine à états au niveau bloc identifie les titres, les tableaux GFM, les listes de tâches, les alertes GitHub et les blocs de formules `$$...$$`
3. Le scan en ligne identifie le code en backticks, les liens, l'emphase et les formules en ligne `$...$`, et émet le flag `has_math`
4. Après avoir nettoyé et filtré les balises et attributs de protocole dangereux pour la sécurité XSS, chargez dynamiquement la feuille de style de police mathématique `18s` en utilisant `ui/math` selon les besoins (configurable via `math.font` dans `site.nt`).
