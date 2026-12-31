# About WebC

WebC consists of the `@webc.site/*` core primitive packages and the `ui/` distributable modules, adhering to the architectural boundary of “statically serving SEO-friendly content and hydrating interactivity via islands.”

## On-Demand Formula Rendering Verification

This page contains mathematical formulas; the build and dev server will automatically detect and inject, on demand, the math font stylesheet configured in `site.nt` (a standalone `18s` `m.css`) and native MathML tags. Pages without formulas incur no formula-script or font-loading overhead.

The inline energy equation $E = mc^2$, the lift formula $L = \frac{1}{2}\rho v^2 S C_L$, and the Gaussian integral:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Architecture Layers

| Layer | Directory | Responsibility |
| :--- | :--- | :--- |
| Low-level primitives | `pkg/` | Web DOM primitives, compile-time i18n, Rsbuild, SSG engine |
| Distributable modules | `ui/` | Style primitives, pure JS utilities, interactive components, zero-regex Markdown and MathML |
| Site assembly | `site/` | `site.nt` routing rules, Pug skeleton templates, lightweight dynamic islands |
