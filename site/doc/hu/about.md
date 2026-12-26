# A WebC-ről

A WebC a `@webc.site/*` alapvető primitívumcsomagokból és a `ui/` terjeszthető modulokból áll, és ragaszkodik ahhoz az architektúrális határhoz, hogy „a SEO-barát tartalmak statikusan, közvetlenül generálódnak, az interaktív képességek pedig sziget-alapon hidratálódnak".

## Képletek igény szerinti renderelésének ellenőrzése

Ez az oldal matematikai képleteket tartalmaz; a build- és fejlesztőszerver automatikusan felismeri őket, és szükség szerint beilleszti a `site.nt` konfigurációban beállított matematikai betűtípus-stíluslapját (a különálló `18s`-es `m.css` fájlt), valamint a natív MathML-címkéket; a képleteket nem tartalmazó oldalak esetén semmilyen képlethez kapcsolódó szkript vagy betűtípusbetöltés nem okoz többletterhelést.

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
