---
date: 2026-12-06T12:00:00Z
tag: #ssg #markdown
---

# Uruchomienie WebC SSG oraz silnika Markdown bez wyrażeń regularnych

Dziś oficjalnie wprowadzamy silnik grup stron statycznych `@webc.site/site` oraz autorski potok renderowania Markdown / MathML oparty na automacie stanów bez wyrażeń regularnych.

## Aktualizacja architektury

- Declaratywna konfiguracja `site.nt` steruje budowaniem wielojęzycznych statycznych stron HTML, stronami przejściowymi do innych języków (`< 1.5KB`) oraz generowaniem Sitemap / RSS
- Czysty automat stanów oparty na znakach analizuje CommonMark, tabele GFM, listy zadań, alerty GitHub oraz wykrywa formuły w notacji `$...$` / `$$...$$`
- Automatycznie generuj pełny zestaw ikon RealFavicon (z podsumowaniem ikon w pamięci podręcznej, pomijając powtarzalne rastrowanie) oraz wielojęzyczne subskrypcje RSS dla poszczególnych kanałów na podstawie `history.csv`
- Responsywne komponenty nawigacji górnej `ui/Side` i `ui/NavMenu` — łączą bezpośrednie linki przyjazne SEO z interakcją wysuwanego menu gestami na urządzeniach mobilnych
