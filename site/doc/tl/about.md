# Tungkol sa WebC

Ang WebC ay binubuo ng mga core primitive package sa `@webc.site/*` at ng mga distributable module sa `ui/`, na nananatili sa hangganan ng arkitektura na "direkta na static output ang SEO-friendly na content, at ang interactive capability ay hydrated ayon sa mga island."

## Pagpapatunay ng on-demand na pag-render ng mga formula

Kasama sa pahinang ito ang mga mathematical formula. Awtomatikong makikilala ng build at development server ang mga ito at, kung kinakailangan, i-inject ang math font stylesheet (`m.css` para sa `18s`) at mga native na MathML tag mula sa `site.nt` configuration; ang mga pahinang walang formula ay hindi maglo-load ng anumang formula script o font.

Ang inline na energy equation na $E = mc^2$ at ang lift formula na $L = \frac{1}{2}\rho v^2 S C_L$, pati na rin ang Gaussian integral:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Mga antas ng arkitektura

| Antas | Direktoryo | Responsibilidad |
| :--- | :--- | :--- |
| Mga primitive sa pinakamababang antas | `pkg/` | Mga primitive para sa Web DOM, i18n sa compile time, Rsbuild, SSG engine |
| Mga distributable module | `ui/` | Mga primitive para sa style, mga tool na purong JS, mga interactive component, Markdown na walang regex, at MathML |
| Pagbuo ng site network | `site/` | Mga panuntunan sa routing ng `site.nt`, mga Pug skeleton template, at magagaan na dynamic na island |
