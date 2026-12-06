# À propos de WebC

WebC est composé des paquets de primitives de base `@webc.site/*` et des modules multi-plateformes distribuables `ui/`, et respecte la frontière architecturale « contenu optimisé SEO rendu statiquement, capacités interactives hydratées par îlots isolés ».

## Vérification du rendu des formules à la demande

Cette page contient des formules mathématiques. Le serveur de build et de développement les détecte automatiquement et injecte à la demande la police Latin Modern Math (`math.woff2`) ainsi que les balises MathML natives ; les pages sans formules ne génèrent aucun script de formule ni coût de chargement de police.

L'équation de l'énergie en ligne $E = mc^2$, la formule de portance $L = \frac{1}{2}\rho v^2 S C_L$, ainsi que l'intégrale de Gauss :

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Couches architecturales

| Couche | Répertoire | Responsabilités |
| :--- | :--- | :--- |
| Primitives bi-plateformes | `pkg/` | DOM Web, PAPI d'éléments Lynx, i18n à la compilation, Rsbuild, moteur SSG |
| Modules distribuables | `ui/` | Primitives de style, utilitaires JS purs, composants multi-plateformes, Markdown et MathML sans expressions régulières |
| Assemblage du site | `site/` | Règles de routage `site.nt`, squelettes Pug, îlots dynamiques légers |
