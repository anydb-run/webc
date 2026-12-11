# A WebC-ről

A WebC a `@webc.site/*` alapvető primitívumcsomagokból és a `ui/` terjeszthető modulokból áll, és ragaszkodik ahhoz az architektúrális határhoz, hogy „a SEO-barát tartalmak statikusan, közvetlenül generálódnak, az interaktív képességek pedig sziget-alapon hidratálódnak".

## Képletek igény szerinti renderelésének ellenőrzése

Ez az oldal matematikai képleteket tartalmaz; a build- és fejlesztői szerver automatikusan felismeri őket, és igény szerint betölti a Latin Modern Math betűtípust (`math.woff2`) valamint a natív MathML-címkéket. A képleteket nem tartalmazó oldalakon semmilyen képlet-szkript- vagy betűtípus-betöltési terhelés nem keletkezik.

Szövegközbeni energiaegyenlet $E = mc^2$ és felhajtóerő-képlet $L = \frac{1}{2}\rho v^2 S C_L$, valamint a Gauss-integrál:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architektúrarétegek

| Réteg | Könyvtár | Feladat |
| :--- | :--- | :--- |
| Alapvető primitívumok | `pkg/` | Web-DOM-primitívumok, fordítási idejű i18n, Rsbuild, SSG-motor |
| Terjeszthető modulok | `ui/` | Stílusprimitívumok, tisztán JS-es eszközök, interaktív komponensek, regex-mentes Markdown és MathML |
| Webhelycsoport-összeállítás | `site/` | `site.nt` útvonalszabályok, Pug-vázlatminták, könnyű dinamikus szigetek |
