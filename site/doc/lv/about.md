# Par WebC

WebC sastāv no `@webc.site/*` kodola primitīvu pakotnēm un `ui/` izplatāmajiem moduļiem, ievērojot arhitektūras robežu: "SEO optimizējamais saturs tiek tieši ģenerēts statiski, interaktivitāte tiek hidrēta kā izolētas salas".

## Formulu renderēšanas pārbaude pēc pieprasījuma

Šajā lapā ir matemātiskās formulas; būvēšanas un izstrādes serveris tās automātiski atpazīs un pēc vajadzības ievietos `site.nt` konfigurācijā norādīto matemātisko fontu stilu lapu (`18s` neatkarīgā `m.css`) un vietējos MathML tagus; lapās bez formulām netiks ielādēts neviens formulas skripts vai fonts, tādēļ nerodas papildu slodze.

Ierindas enerģijas vienādojums $E = mc^2$ un pacēlājspēka formula $L = \frac{1}{2}\rho v^2 S C_L$, kā arī Gausa integrālis:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arhitektūras slāņi

| Slānis | Direktorijs | Atbildība |
| :--- | :--- | :--- |
| Zemākais primitīvu slānis | `pkg/` | Web DOM primitīvi, i18n kompilācijas laikā, Rsbuild, SSG dzinējs |
| Izplatāmie moduļi | `ui/` | Stila primitīvi, tīri JS rīki, interaktīvi komponenti, Markdown bez regulārajām izteiksmēm un MathML |
| Vietņu kopu komplektēšana | `site/` | `site.nt` maršrutēšanas noteikumi, Pug skeleta veidnes, vieglas dinamiskas salas |
