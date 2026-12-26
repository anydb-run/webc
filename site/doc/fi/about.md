# Tietoa WebC:stä

WebC koostuu `@webc.site/*`-ydinprimitiivipaketeista ja `ui/`-jakeluosista sekä noudattaa arkkitehtuurista rajaa: "SEO-ystävällinen sisältö tuotetaan suoraan staattisena, interaktiiviset ominaisuudet hydraataan saarekkeittain".

## Kaavojen tilauspohjainen renderöintitarkistus

Tämä sivu sisältää matemaattisia kaavoja. Rakennus- ja kehityspalvelin tunnistaa ne automaattisesti ja sisällyttää tarvittaessa `site.nt`-konfiguraatiossa määritellyt matemaattisen fontin tyylitiedostot (erillinen `m.css`-tiedosto nimeltä `18s`) sekä natiivit MathML-tagit. Sivut, joilla ei ole kaavoja, eivät lataa kaavoihin liittyviä skriptejä eivätkä fontteja, joten niihin ei koidu lisäkuormitusta.

Rivimäinen energiyhtälö $E = mc^2$ ja nosteenvoiman kaava $L = \frac{1}{2}\rho v^2 S C_L$ sekä Gaussin integraali:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arkkitehtuurin kerrokset

| Kerros | Hakemisto | Vastuualueet |
| :--- | :--- | :--- |
| Alustason primitiivit | `pkg/` | Web DOM -primitiivit, käännösaikainen i18n, Rsbuild, SSG-moottori |
| Jakeluosat | `ui/` | Tyyliprimitiivit, puhtaat JS-työkalut, interaktiiviset komponentit, regex-vapaa Markdown ja MathML |
| Sivustoryhmien koostaminen | `site/` | `site.nt`-reitityssäännöt, Pug-runkomallineet, kevyet dynaamiset saarekkeet |
