---
Lancement du moteur WebC SSG et du moteur Markdown sans regex
date: 2026-12-06T12:00:00Z
---

# Lancement du moteur WebC SSG et du moteur Markdown sans regex

Aujourd'hui, nous introduisons officiellement le moteur de site statique `@webc.site/site` ainsi que notre pipeline de rendu Markdown / MathML basé sur une machine à états sans regex.

## Mise à jour de l'architecture

- La configuration déclarative `site.nt` pilote la génération de HTML statique multilingue, les pages d'interlingue (inférieures à `< 1.5KB`) ainsi que la production de Sitemaps / RSS.
- Une machine à états purement textuelle analyse CommonMark, les tableaux GFM, les listes de tâches, les alertes GitHub ainsi que la détection de formules `$...$` / `$$...$$`.
- Génération automatique de l'ensemble des icônes RealFavicon (le cache `.favicon.hash` évite la rasterisation redondante) et d'abonnements RSS multilingues par canal basés sur `history.csv`.
- Composants de navigation supérieure réactifs `ui/Side` et `ui/NavMenu`, optimisés pour le référencement naturel via des liens directement rendus et pour l'interaction par glissement sur mobile.
