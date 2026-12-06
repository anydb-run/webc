# Sobre WebC

WebC está compuesto por los paquetes de primitivas núcleo `@webc.site/*` y los módulos multiplataforma distribuibles de `ui/`, manteniendo como frontera arquitectónica que «el contenido SEO-optimizable se sirve estáticamente y las capacidades interactivas se hidratan por islas».

## Verificación de renderizado de fórmulas bajo demanda

Esta página contiene fórmulas matemáticas; el servidor de compilación y desarrollo las identificará automáticamente e inyectará bajo demanda la fuente Latin Modern Math (`math.woff2`) y las etiquetas nativas de MathML; las páginas sin fórmulas no generarán ningún sobrecosto de carga de scripts de fórmulas ni de fuentes.

La ecuación de energía en línea $E = mc^2$ y la fórmula de sustentación $L = \frac{1}{2}\rho v^2 S C_L$, así como la integral gaussiana:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Capas de arquitectura

| Capa | Directorio | Responsabilidad |
| :--- | :--- | :--- |
| Primitivas de doble plataforma | `pkg/` | DOM de Web, PAPI de Lynx Element, i18n en tiempo de compilación, Rsbuild, motor SSG |
| Módulos distribuibles | `ui/` | Primitivas de estilo, utilidades JS puras, componentes multiplataforma, Markdown y MathML sin regex |
| Ensamblaje de sitios | `site/` | Reglas de enrutamiento `site.nt`, plantillas de esqueleto en Pug, islas dinámicas ligeras |
