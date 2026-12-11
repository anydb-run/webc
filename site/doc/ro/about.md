# Despre WebC

WebC este alcătuit din pachetele de primitive de bază `@webc.site/*` și din modulele distribuibile `ui/`, respectând limita arhitecturală „conținutul SEO este livrat direct static, iar interactivitatea este hidratată pe insule”.

## Verificarea randării formulelor la cerere

Această pagină conține formule matematice, iar procesul de compilare și serverul de dezvoltare le vor detecta automat și vor injecta, la cerere, fontul Latin Modern Math (`math.woff2`) și etichete MathML native; paginile fără formule nu vor antrena niciun cost suplimentar pentru scripturi de formule sau încărcarea fonturilor.

Ecuația energiei în linie $E = mc^2$ și formula portanței $L = \frac{1}{2}\rho v^2 S C_L$, precum și integrala gaussiană:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Stratificarea arhitecturii

| Nivel | Director | Responsabilități |
| :--- | :--- | :--- |
| Primitive de bază | `pkg/` | Primitive Web DOM, i18n la compilare, Rsbuild, motor SSG |
| Module distribuibile | `ui/` | Primitive de stil, utilitare JS pure, componente interactive, Markdown fără expresii regulate și MathML |
| Asamblarea rețelei de site-uri | `site/` | Reguli de rutare `site.nt`, șabloane-schelet Pug, insule dinamice ușoare |
