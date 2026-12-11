# O WebC

WebC sestavljata jedrni paket primitivov `@webc.site/*` in distribuirljivi modul `ui/`, pri čemer se dosledno drži arhitekturne meje: »vsebina, primerna za SEO, se statično izpiše neposredno, interaktivnost pa se hidrira po izoliranih otokih«.

## Preverjanje prikaza formul po potrebi

Ta stran vsebuje matematične formule. Strežnik za gradnjo in razvoj samodejno prepozna formule ter po potrebi vstavi pisavo Latin Modern Math (`math.woff2`) in izvorne oznake MathML; strani brez formul ne povzročijo nobenih dodatnih stroškov nalaganja skriptov za formule ali pisav.

Vrstična enačba energije $E = mc^2$ in enačba vzgonu $L = \frac{1}{2}\rho v^2 S C_L$, pa tudi Gaussova integracija:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Razreditev arhitekture

| Raven | Imenik | Odgovornost |
| :--- | :--- | :--- |
| Osnovni primitivi | `pkg/` | Primitivi za web DOM, i18n v času prevajanja, Rsbuild, pogon SSG |
| Distribuirljivi moduli | `ui/` | Slogovni primitivi, orodja v čistem JS, interaktivne komponente, Markdown brez regularnih izrazov in MathML |
| Sestavljanje omrežja spletnih mest | `site/` | Pravila usmerjanja `site.nt`, ogrodni predlogi Pug, lahki dinamični otoki |
