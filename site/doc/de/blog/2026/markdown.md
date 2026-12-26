---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Regex-freie State-Machine-Markdown und bedarfsgesteuertes MathML-Design

Um das Paketvolumen des ersten Bildschirms zu begrenzen und den Backtracking-Overhead komplexer regulärer Ausdrücke zu eliminieren, implementieren wir die Analyse in `ui/markdown` ausschließlich auf Basis einer Zeichenkodierungs-State-Machine und laden bei Vorhandensein von Formeln `ui/math` bedarfsgesteuert und verzögert.

## Kern-Pipeline

1. Scannen der ersten Zeile und Trennung der Frontmatter-Schlüssel-Wert-Paare, unter Beibehaltung des ursprünglichen Dokumententitels und der Datums-Metadaten
2. Blockweise Erkennung von Überschriften, GFM-Tabellen, Aufgabenlisten, GitHub-Alerts und `$$...$$`-Formelblöcken durch die State-Machine
3. Zeilenweises Scannen zur Erkennung von Backtick-Code, Links, Hervorhebungen und `$...$`-Inline-Formeln; Ausgabe des `has_math`-Markers
4. Nach der sicheren Bereinigung und Filterung gefährlicher Tags sowie Protokollattribute im Rahmen von XSS wird bei Bedarf `ui/math` eingebunden, um das mathematische Schriftarten-Stylesheet `18s` dynamisch zu laden (konfigurierbar über `math.font` in `site.nt`).
