# À propos de WebC

WebC est composé des paquets de primitives de base `@webc.site/*` et des modules distribuables `ui/`, en maintenant la frontière architecturale « sortie statique directe du contenu optimisé SEO, hydratation des capacités interactives par îlots ».

## Vérification du rendu des formules à la demande

Cette page contient des formules mathématiques. Le serveur de construction et de développement les détecte automatiquement et injecte, si nécessaire, la feuille de style de police mathématique configurée dans `site.nt` (`m.css` indépendant pour `18s`) ainsi que les balises MathML natives. Les pages sans formules n'entraînent aucun surcoût lié au chargement de scripts ou de polices mathématiques.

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
