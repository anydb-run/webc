# Om WebC

WebC består av kjerneprimitivpakka `@webc.site/*` og dei distribuerbare modulane i `ui/`, og held fast ved arkitekturgrensa «SEO-venleg innhald leverast statisk direkte, medan interaktivitet vert hydrert som isolerte øyar».

## Validering av formelavbilding ved behov

Denne sida inneheld matematiske formlar. Bygg- og utviklingstenaren gjenkjenner dei automatisk og set inn skrifttypen Latin Modern Math (`math.woff2`) og native MathML-taggar ved behov. Sider utan formlar skaper ingen kostnader knytte til formelskript eller innlasting av skrifttypar.

Den inline energi-likninga $E = mc^2$ og løftkraftformelen $L = \frac{1}{2}\rho v^2 S C_L$, samt Gauss-integralet:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arkitekturlag

| Lag | Katalog | Ansvarsområde |
| :--- | :--- | :--- |
| Grunnleggjande primitivar | `pkg/` | Web DOM-primitivar, i18n under kompilering, Rsbuild, SSG-motor |
| Distribuerbare modular | `ui/` | Stilprimitivar, reine JS-verktøy, interaktive komponentar, Markdown utan regulære uttrykk og MathML |
| Samansetjing av stasjonsklusten | `site/` | Rutereglar i `site.nt`, Pug-ryggmal og lette dynamiske øyar |
