# Om WebC

WebC består av kjerneprimitivene i `@webc.site/*` og de distribuerbare modulene i `ui/`, og holder fast ved arkitekturgrensen «statisk direkteutskrift av SEO-vennligt innhold, interaktivitet hydreres som isolerte øyer».

## Verifisering av formelrendering ved behov

Denne siden inneholder matematiske formler. Bygg- og utviklingstjenestene gjenkjenner dem automatisk og injiserer skrifttypen Latin Modern Math (`math.woff2`) samt native MathML-tagger ved behov. Sider uten formler genererer ingen formelskript eller belastning fra innlasting av skrifttyper.

Den innebygde energiligningen $E = mc^2$ og løftkraftformelen $L = \frac{1}{2}\rho v^2 S C_L$, samt Gauss-integralet:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arkitekturlag

| Lag | Katalog | Ansvar |
| :--- | :--- | :--- |
| Grunnleggende primativer | `pkg/` | Web DOM-primativer, i18n på kompileringstidspunktet, Rsbuild, SSG-motor |
| Distribuerbare moduler | `ui/` | Stilprimativer, verktøy i ren JS, interaktive komponenter, Markdown uten regulære uttrykk og MathML |
| Nettstedsklyngesammensetning | `site/` | Ruteregler for `site.nt`, Pug-rammemaler, lette dynamiske isolerte øyer |
