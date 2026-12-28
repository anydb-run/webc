# Oor WebC

WebC bestaan uit die `@webc.site/*`-kernprimitiefpakket en die `ui/`-verspreibare module en handhaaf die argitektoniese grens: "statishe reguituitvoer van SEO-vriendelike inhoud, met interaktiewe vermoëns wat as afsonderlike eilande gehidreer word".

## Verifikasie van formule-afwerking na gelang van behoeftes

Hierdie bladsy bevat wiskundige formules. Die bou- en ontwikkelingbedieners herken dit outomaties en voeg na gelang van die behoeftes die wiskundige lettertipe-bladstil (die onafhanklike `m.css` van `18s`) en oorspronklike MathML-etikette in wat deur `site.nt` gekonfigureer is; bladsye sonder formules sal geen formuleskrif of lettertipe-laai-oorhead genereer nie.

Die inline-energievergelyking $E = mc^2$ en die opwaartse-kragvergelyking $L = \frac{1}{2}\rho v^2 S C_L$, asook die Gauss-integraal:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Argitektuurlaagindeling

| Laag | Gids | Verantwoordelikheid |
| :--- | :--- | :--- |
| Onderste primitiewe laag | `pkg/` | Web-DOM-primitiewe, vertaling tydens kompilering, Rsbuild, SSG-enjin |
| Verspreibare module | `ui/` | Stylprimitiewe, suiwer JS-hulpmiddels, interaktiewe komponente, nul-reguliere-uitdrukking Markdown en MathML |
| Webwerf-groep-opbou | `site/` | `site.nt`-roetereëls, Pug-skelettemplates, ligte dinamiese eilande |
