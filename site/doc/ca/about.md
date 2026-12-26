# Sobre WebC

WebC està format pel paquet de primitives bàsiques `@webc.site/*` i els mòduls distribuïbles de `ui/`, i manté el límit arquitectònic de «generació estàtica directa de contingut compatible amb SEO, amb capacitat d'interactivitat hidratada per illots».

## Verificació de renderització de fórmules segons necessitat

Aquesta pàgina conté fórmules matemàtiques; el servidor de construcció i desenvolupament les detecta automàticament i injecta, segons calgui, la fulla d’estils de tipografia matemàtica configurada a `site.nt` (`m.css` independent de `18s`) i les etiquetes MathML natives; les pàgines sense fórmules no generaran cap càrrec addicional per scripts o càrrega de tipografies relacionats amb les fórmules.

L'equació d'energia en línia $E = mc^2$ i la fórmula de sustentació $L = \frac{1}{2}\rho v^2 S C_L$, així com la integral gaussiana:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Capes de l'arquitectura

| Capa | Directori | Responsabilitats |
| :--- | :--- | :--- |
| Primitives bàsiques | `pkg/` | Primitives del DOM de Web, i18n en temps de compilació, Rsbuild, motor SSG |
| Mòduls distribuïbles | `ui/` | Primitives d'estil, eines en JS pur, components interactius, Markdown sense expressions regulars i MathML |
| Muntatge del conjunt de llocs | `site/` | Regles de rutes de `site.nt`, plantilles base en Pug, illots dinàmics lleugers |
