# Over WebC

WebC bestaat uit de kernprimitieven `@webc.site/*` en de distribueerbare modules `ui/`, en hanteert de architecturale grens van "statische output voor SEO-vriendelijke content, met interactiecapaciteit die als geïsoleerde eilanden wordt gehydrateerd".

## Verificatie van on-demand rendering van formules

Deze pagina bevat wiskundige formules. De build- en ontwikkelingsservers herkennen deze automatisch en injecteren naar behoefte de wiskundige lettertype-stijlbladen (de onafhankelijke `m.css` van `18s`) en de native MathML-tags die zijn geconfigureerd in `site.nt`; pagina's zonder formules genereren geen wiskundige scripts of extra laadkosten voor lettertypen.

De inline energievergelijking $E = mc^2$ en de liftvergelijking $L = \frac{1}{2}\rho v^2 S C_L$, evenals de Gauss-integraal:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architectuurlagen

| Laag | Map | Verantwoordelijkheid |
| :--- | :--- | :--- |
| Basisprimitieven | `pkg/` | Web DOM-primitieven, i18n tijdens de build, Rsbuild, SSG-engine |
| Distribueerbare modules | `ui/` | Stijlprimitieven, pure JS-tools, interactieve componenten, Markdown zonder reguliere expressies en MathML |
| Samenstelling van het sitecluster | `site/` | Routeregels in `site.nt`, Pug-skelettemplates, lichtgewicht dynamische eilanden |
