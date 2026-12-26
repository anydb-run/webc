# WebC-ri buruz

WebC `@webc.site/*` oinarrizko primitibo-paketez eta `ui/` banatzeko moduko modulez osatuta dago, eta «SEO-gamarko edukiak zuzenean estatikoetan ateratzea, interaktibotasuna uharte isolatuen arabera hidratatzea» arkitektura-muga mantentzen du.

## Formulak beharren arabera errendatzearen egiaztapena

Orrialde honek formula matematikoak ditu; eraikuntza- eta garapen-zerbitzariek automatikoki antzeman eta behar den moduan txertatuko dituzte `site.nt` konfigurazioan ezarritako letra-tipo matematikoen estilo-orria (`18s`-eko `m.css` independentea) eta jatorrizko MathML etiketak; formula matematikorik gabeko orrialdeek ez dute formula-eskripturik edo letra-tipoen kargatze-gasturik sortuko.

Lineako energia-ekuazioa $E = mc^2$ eta altxamintza-formula $L = \frac{1}{2}\rho v^2 S C_L$, baita Gauss-en integrala ere:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arkitekturaren geruzak

| Geruza | Direktorioa | Erantzukizuna |
| :--- | :--- | :--- |
| Oinarrizko primitiboak | `pkg/` | Web DOM primitiboak, konpilazio-denborako i18n, Rsbuild eta SSG motorra |
| Banatzeko moduko moduleak | `ui/` | Estilo-primitiboak, JS hutseko tresnak, interaktibotasun-osagaiak, erregularrik gabeko Markdowna eta MathML |
| Webgune-multzoaren muntaketa | `site/` | `site.nt` bideratze-arauak, Pug-hezurreko plantxak eta uharte dinamiko arinak |
