# Acerca de WebC

WebC está compuesto por los paquetes de primitivas centrales `@webc.site/*` y los módulos distribuibles de `ui/`, y mantiene una frontera arquitectónica estricta: «el contenido optimizado para SEO se entrega directamente de forma estática y las capacidades interactivas se hidratan por islas».

## Verificación del renderizado de fórmulas bajo demanda

Esta página contiene fórmulas matemáticas. El servidor de construcción y desarrollo las detectará automáticamente e inyectará, según sea necesario, la hoja de estilos de fuentes matemáticas configurada en `site.nt` (`m.css` independiente para `18s`) y las etiquetas MathML nativas; las páginas sin fórmulas no generarán ningún script ni carga adicional de fuentes relacionadas.

La ecuación de energía en línea $E = mc^2$ y la fórmula de sustentación $L = \frac{1}{2}\rho v^2 S C_L$, así como la integral gaussiana:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Capas de la arquitectura

| Nivel | Directorio | Responsabilidad |
| :--- | :--- | :--- |
| Primitivas de bajo nivel | `pkg/` | Primitivas del DOM web, i18n en tiempo de compilación, Rsbuild y motor de SSG |
| Módulos distribuibles | `ui/` | Primitivas de estilo, utilidades de JS puro, componentes interactivos, Markdown sin expresiones regulares y MathML |
| Ensamblaje de la red de sitios | `site/` | Reglas de enrutamiento de `site.nt`, plantillas esqueléticas de Pug e islas dinámicas ligeras |
