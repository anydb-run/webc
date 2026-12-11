---
title: Lancement du moteur WebC SSG et du moteur Markdown sans regex
date: 2026-12-06T12:00:00Z
---

# Lancement du moteur WebC SSG et du moteur Markdown sans regex

Aujourd'hui, nous introduisons officiellement le moteur de sites statiques `@webc.site/site` et notre pipeline de rendu Markdown / MathML maison, fondé sur une machine à états sans regex.

## Mise à niveau architecturale

- La configuration déclarative `site.nt` pilote la génération de HTML statique multilingue, les pages d'interlingue légères (`< 1.5KB`) ainsi que la production de Sitemaps / RSS
- Une machine à états purement textuelle analyse CommonMark, les tableaux GFM, les listes de tâches, les alertes GitHub et la détection de formules `$...$` / `$$...$$`
- Génération automatique de l'ensemble des icônes RealFavicon (le cache `.favicon.hash` évite la rasterisation redondante) et d'abonnements RSS multilingues par canal basés sur `history.csv`
- Composants de navigation supérieure réactifs `ui/Side` et `ui/NavMenu`, conciliant liens directs pour le SEO et interaction par tiroir gestuel sur mobile
