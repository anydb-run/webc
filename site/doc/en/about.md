# About WebC

WebC is composed of the `@webc.site/*` core primitive packages and the `ui/` distributable cross-platform modules, adhering to the architectural boundary of "SEO-friendly content rendered statically; interactive capabilities hydrated per island."

## On-Demand Formula Rendering Verification

This page contains mathematical formulas. The build and dev server will automatically detect and inject the Latin Modern Math font (`math.woff2`) and native MathML tags on demand; pages without formulas incur zero overhead from formula scripts or font loading.

The inline energy equation $E = mc^2$, the lift formula $L = \frac{1}{2}\rho v^2 S C_L$, and the Gaussian integral:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architecture Layers

| Layer | Directory | Responsibility |
| :--- | :--- | :--- |
| Dual-end primitives | `pkg/` | Web DOM, Lynx Element PAPI, compile-time i18n, Rsbuild, SSG engine |
| Distributable modules | `ui/` | Style primitives, pure JS utilities, cross-platform components, zero-regex Markdown & MathML |
| Site assembly | `site/` | `site.nt` routing rules, Pug skeleton templates, lightweight dynamic islands |
