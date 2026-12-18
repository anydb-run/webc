# Pri WebC

WebC konsistas el la kernaj primitivaj pakoj `@webc.site/*` kaj la distribuaj moduloj `ui/`, kaj ĝi postulas la arkitekturan limon «stata rekteligo de SEO-ebla enhavo, hidratigo de interaga kapablo laŭ izolaj insuloj».

## Verifiko de laŭbezona renderado de formuloj

Ĉi tiu paĝo enhavas matematikajn formulojn; la konstru- kaj developaj serviloj aŭtomate rekonos ilin kaj laŭbezone injektos la tiparon Latin Modern Math (`math.woff2`) kaj la naturajn MathML-etikedojn; paĝoj sen formuloj ne generos iujn formulan skripton nek tiparan ŝarĝokoston.

La enlinia energiekvacio $E = mc^2$ kaj la leviĝa formulo $L = \frac{1}{2}\rho v^2 S C_L$, krome la integralo de Gauss:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arkitektura tavoligo

| Nivelo | Katalogo | Respondemo |
| :--- | :--- | :--- |
| Fundamentaj primitivoj | `pkg/` | Web DOM-primitivoj, kompiltempa i18n, Rsbuild, SSG-motoro |
| Distribuaj moduloj | `ui/` | Stilaj primitivoj, puraj JS-iloj, interajaj komponantoj, Markdown sen regulaj esprimoj kaj MathML |
| Retejara kunmeto | `site/` | Rutreguloj de `site.nt`, Pug-skeletaj ŝablonoj, malpezaj dinamikaj izolaj insuloj |
