# Sobre WebC

WebC está composto polos paquetes de primitivas centrais `@webc.site/*` e polos módulos distribuibles de `ui/`, mantendo os límites arquitectónicos de «xerar directamente contido estático optimizado para SEO, mentres as capacidades interactivas se hidratan illadamente».

## Verificación da renderización de fórmulas segundo sexa necesario

Esta páxina inclúe fórmulas matemáticas; o servidor de construción e desenvolvemento identifícaas automaticamente e inxecta segundo sexa necesario a fonte Latin Modern Math (`math.woff2`) e as etiquetas MathML nativas. As páxinas sen fórmulas non xerarán ningún gasto asociado á carga de scripts ou fontes de fórmulas.

Ecuación da enerxía no corpo do texto $E = mc^2$ e fórmula da sustentación $L = \frac{1}{2}\rho v^2 S C_L$, así como a integral gaussiana:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Capas da arquitectura

| Capa | Directorio | Responsabilidades |
| :--- | :--- | :--- |
| Primitivas de baixo nivel | `pkg/` | Primitivas do DOM de Web, i18n en tempo de compilación, Rsbuild, motor SSG |
| Módulos distribuibles | `ui/` | Primitivas de estilo, ferramentas en JS puro, compoñentes interactivos, Markdown sen expresións regulares e MathML |
| Ensamblaxe do conxunto de sitios | `site/` | Regras de enrutamento de `site.nt`, modelos base en Pug, illas dinámicas lixeiras |
