# Om WebC

WebC består af kerneprimitiverne `@webc.site/*` og de distribuerbare moduler i `ui/`, og fastholder arkitektonisk grænsefladen: »statisk direkte udlevering af SEO-venligt indhold, mens interaktivitet hydreres som isolerede øer«.

## Validering af formelgengivelse efter behov

Denne side indeholder matematiske formler. Bygge- og udviklingsserveren genkender dem automatisk og injicerer efter behov det i `site.nt` konfigurerede matematikskriftsstilark (`m.css` som en separat fil under `18s`) samt native MathML-tags. Sider uden formler genererer ingen formelscripts eller ekstra omkostninger ved indlæsning af skrifttyper.

Den inline-energiligning $E = mc^2$ samt løftkraftsformlen $L = \frac{1}{2}\rho v^2 S C_L$ og Gauss-integralet:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arkitektonisk lagdeling

| Lag | Katalog | Ansvar |
| :--- | :--- | :--- |
| Grundlæggende primitiver | `pkg/` | Web DOM-primitiver, i18n på kompileringsniveau, Rsbuild, SSG-motor |
| Distribuerbare moduler | `ui/` | Stilprimitiver, værktøjer i ren JS, interaktive komponenter, Markdown uden regulære udtryk samt MathML |
| Sammensætning af websamlinger | `site/` | Routingsregler i `site.nt`, Pug-skelettempler, letvægtsdynamiske isolerede øer |
