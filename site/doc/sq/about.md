# Rreth WebC

WebC përbëhet nga paketat bazë `@webc.site/*` dhe moduli i shpërndashëm `ui/`, duke respektuar kufirin e arkitekturës: «përmbajtje statike e gatshme për SEO, ndërsa aftësitë ndërvepruese hidratezohen si ishuj të veçuar».

## Verifikimi i renderimit sipas nevojës të formulave

Kjo faqe përmban formula matematike; serveri i ndërtimit dhe zhvillimit i njeh automatikisht dhe, sipas nevojës, injekton fletën e stilit të shkronjave matematike të konfiguruar në `site.nt` (`m.css` të pavarur `18s`) si edhe etiketat origjinale MathML; faqet pa formula nuk do të krijojnë asnjë barrë nga skriptet ose ngarkimi i shkronjave matematike.

Ekuacioni i energjisë brenda tekstit $E = mc^2$, formula e forcës së ngritjes $L = \frac{1}{2}\rho v^2 S C_L$, si edhe integrali i Gausit:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Shtresëzimi i arkitekturës

| Shtresa | Direktoria | Përgjegjësitë |
| :--- | :--- | :--- |
| Primitivet bazë | `pkg/` | Primitivet e Web DOM-it, i18n në kohën e kompilimit, Rsbuild, motori SSG |
| Modelet e shpërndashme | `ui/` | Primitivet e stilit, mjetet me JS të pastër, komponentët ndërveprues, Markdown pa rregulla të përgjithshme dhe MathML |
| Montimi i grupit të faqeve | `site/` | Rregullat e rrugëtimit `site.nt`, template-ët skeletë Pug, ishujt dinamikë të lehtë |
