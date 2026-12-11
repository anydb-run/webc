# À propos de WebC

WebC est composé des paquets de primitives de base `@webc.site/*` et des modules distribuables `ui/`, en maintenant la frontière architecturale « sortie statique directe du contenu optimisé SEO, hydratation des capacités interactives par îlots ».

## Vérification du rendu des formules à la demande

Cette page contient des formules mathématiques ; les serveurs de compilation et de développement les détectent automatiquement et injectent à la demande la police Latin Modern Math (`math.woff2`) et les balises MathML natives ; les pages sans formule ne génèrent aucun script de formule ni aucun surcoût de chargement de police.

Équation d'énergie en ligne $E = mc^2$ et formule de portance $L = \frac{1}{2}\rho v^2 S C_L$, ainsi que l'intégrale de Gauss :

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Couches architecturales

| Couche | Répertoire | Responsabilité |
| :--- | :--- | :--- |
| Primitives de base | `pkg/` | Primitives DOM Web, i18n à la compilation, Rsbuild, moteur SSG |
| Modules distribuables | `ui/` | Primitives de style, utilitaires JS purs, composants interactifs, Markdown sans regex et MathML |
| Assemblage du réseau de sites | `site/` | Règles de routage `site.nt`, modèles de squelette Pug, îlots dynamiques légers |
