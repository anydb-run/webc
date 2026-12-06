# Über WebC

WebC besteht aus den Kern-Primitivpaketen `@webc.site/*` und den verteilbaren plattformübergreifenden Modulen unter `ui/` und hält an den Architekturgrenzen „Statische Direktausgabe von SEO-tauglichem Inhalt, Interaktionsfähigkeiten per Insel hydriert" fest.

## Validierung der bedarfsgesteuerten Formeldarstellung

Diese Seite enthält mathematische Formeln. Build- und Entwicklungsserver erkennen diese automatisch und injizieren bei Bedarf die Latin Modern Math-Schriftart (`math.woff2`) sowie native MathML-Tags; Seiten ohne Formeln erzeugen keinerlei Formelskripte oder Schriftart-Ladeaufwände.

Die inline Energiegleichung $E = mc^2$ und die Auftriebsformel $L = \frac{1}{2}\rho v^2 S C_L$ sowie das Gauß-Integral:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architektur-Ebenen

| Ebene | Verzeichnis | Verantwortung |
| :--- | :--- | :--- |
| Dual-Primitivs | `pkg/` | Web-DOM, Lynx Element PAPI, Buildzeit-i18n, Rsbuild, SSG-Engine |
| Verteilbare Module | `ui/` | Stilsprimitivs, reine JS-Tools, plattformübergreifende Komponenten, regex-freies Markdown und MathML |
| Site-Cluster-Ensemble | `site/` | `site.nt`-Routingregeln, Pug-Grundgerüst-Vorlagen, leichte dynamische Inseln |
