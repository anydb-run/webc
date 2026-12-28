# Om WebC

WebC består av kärnprimitivpaketen `@webc.site/*` och de distribuerbara modulerna `ui/`, med en fast arkitektonisk gräns: SEO-erbjudet innehåll levereras statiskt direkt medan interaktiv funktion hydreras som isolerade öar.

## Validering av formelrendering vid behov

Denna sida innehåller matematiska formler. Bygg- och utvecklingsservrarna känner automatiskt igen dem och injicerar vid behov matematiktypsnittets stilmall (den fristående `m.css` för `18s`) samt nativa MathML-taggar från `site.nt`-konfigurationen. Sidor utan formler genererar inga formlerskript eller typsnittsladdningar och medför därmed ingen extra belastning.

Den inline-formulerade energiekvationen $E = mc^2$, lyftkraftsekvationen $L = \frac{1}{2}\rho v^2 S C_L$ samt Gaussintegralen:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arkitektoniska lager

| Lager | Katalog | Ansvar |
| :--- | :--- | :--- |
| Grundläggande primitiver | `pkg/` | Web DOM-primitiver, i18n vid kompilering, Rsbuild, SSG-motor |
| Distribuerbara moduler | `ui/` | Stilprimitiver, rena JS-verktyg, interaktiva komponenter, Markdown utan regular uttryck samt MathML |
| Webbplatsgruppssammansättning | `site/` | Routingregler i `site.nt`, Pug-skelettmallar, lätta dynamiska isolerade öar |
