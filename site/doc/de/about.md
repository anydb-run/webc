# Über WebC

WebC besteht aus dem `@webc.site/*`-Kernprimitivpaket und dem `ui/`-verteilbaren Modul und hält an der Architekturgrenze „SEO-taugliche Inhalte statisch direkt ausliefern, interaktive Funktionen als Inseln hydratisieren" fest.

## Bedarfsorientierte Formel-Renderung – Verifikation

Diese Seite enthält mathematische Formeln. Der Build- und Entwicklungsserver erkennt diese automatisch und lädt bei Bedarf die in `site.nt` konfigurierte Stylesheet für mathematische Schriftarten (die eigenständige `m.css` von `18s`) sowie native MathML-Tags. Seiten ohne Formeln verursachen keinerlei Overhead durch Formelskripte oder Schriftartenladungen.

Die inline Energiegleichung $E = mc^2$, die Auftriebsformel $L = \frac{1}{2}\rho v^2 S C_L$ sowie das Gauß-Integral:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architekturschichtung

| Ebene | Verzeichnis | Zuständigkeit |
| :--- | :--- | :--- |
| Untere Primitiv-Ebene | `pkg/` | Web-DOM-Primitiven, Kompilierzeit-i18n, Rsbuild, SSG-Engine |
| Verteilbare Module | `ui/` | Stil-Primitiven, reine JS-Utilities, interaktive Komponenten, regex-freies Markdown und MathML |
| Site-Gruppen-Assembly | `site/` | `site.nt`-Routing-Regeln, Pug-Skelett-Vorlagen, leichte dynamische Inseln |
