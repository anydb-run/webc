# O WebC

WebC składa się z pakietów rdzeniowych prymitywów `@webc.site/*` oraz modułów dystrybuowalnych `ui/`, trzymając się granic architektonicznych „statyczne generowanie treści przyjaznych SEO, a interaktywność przez hydratację izolowanych wysp".

## Weryfikacja renderowania wzorów na żądanie

Ta strona zawiera wzory matematyczne; serwer budowania i serwer deweloperski automatycznie je rozpoznaje oraz w razie potrzeby wstrzykuje czcionkę Latin Modern Math (`math.woff2`) oraz natywne znaczniki MathML; strony bez wzorów nie generują żadnych skryptów ani obciążeń związanych z ładowaniem czcionek.

Równanie energii w trybie wierszowym $E = mc^2$ oraz wzór na siłę nośną $L = \frac{1}{2}\rho v^2 S C_L$, a także całka Gaussa:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Warstwy architektury

| Warstwa | Katalog | Odpowiedzialność |
| :--- | :--- | :--- |
| Prymitywy niskiego poziomu | `pkg/` | Prymitywy Web DOM, i18n na etapie kompilacji, Rsbuild, silnik SSG |
| Moduły dystrybuowalne | `ui/` | Prymitywy stylów, narzędzia czysto JS, komponenty interaktywne, Markdown bez wyrażeń regularnych oraz MathML |
| Składanie sieci witryn | `site/` | Reguły routingu `site.nt`, szablony szkieletowe Pug, lekkie dynamiczne wyspy |
