# Mise en page adaptative du premier écran de la page d'accueil

En écran large, le titre, la description et les boutons d'action sont alignés à gauche, le logo à droite. En écran étroit, le logo et le titre sont côte à côte et centrés, la description et les boutons occupent chacun une ligne. Lors du changement de mise en page, les nœuds et la progression des animations existants sont conservés.

## Exemple d'intégration

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Un nouveau paradigme de développement né pour l'intelligence artificielle</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Tous les composants</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentation</a>
      </div>
    </div>
  </div>
</section>
```

## Points clés d'utilisation

- Le composant ne fournit que des styles, aucune fonction de montage n'est à appeler. Le logo peut être une image ou un conteneur avec un canvas. L'interaction et le nettoyage incombent à l'utilisateur.
- La description et la zone d'action sont toutes deux optionnelles. En écran étroit, deux boutons ont la même largeur, et un bouton unique occupe toute la zone d'action. Un texte long peut passer à la ligne.
- Sur le nœud racine, définissez `--hero-title` et `--hero-title-sm` pour ajuster la taille de police du titre en écran large et en écran étroit. Le bouton principal reprend `--bg-main`.

## Utiliser le logotype de la marque

Ajouter `Branded` au nœud racine, conserver le texte du titre via `<h1><span>Nom de marque</span></h1>` et définir `--hero-aspect` au ratio d'aspect du logotype. La source SVG du logotype est importée en JS via `?raw` et transmise à [Word3d](../../../Word3d/i18n/zh/README.md) ; `--hero-word` n'est plus utilisé. Sur les écrans étroits, on soustrait les espacements de la largeur totale, divise par le ratio d'aspect du logotype plus un, pour obtenir la hauteur commune de l'icône et du logotype. Si l'icône comporte des marges transparentes uniformes sur ses quatre côtés, `--hero-inset` précise la proportion de la marge d'un seul côté. Sur les écrans larges, l'icône est disposée selon la hauteur du contenu de gauche, sa taille étant limitée en cas d'espace insuffisant. Les modes impression et couleurs forcées affichent le titre d'origine.

`--hero-wide` et `--hero-narrow` contrôlent respectivement la largeur maximale de la zone de texte en chinois sur les grands écrans et celle de l'ensemble du contenu sur les petits écrans. L'introduction utilise `--hero-ink` et `--hero-edge` pour contrôler la couleur du texte et de sa bordure inférieure. Le modèle fournit `--hero-chars` comme valeur initiale du premier écran au nœud racine, en fonction de la longueur de la traduction en cours ; l'activation de `heroView` monte simultanément le composant script pur [textFit](../../../textFit/i18n/zh/README.md), qui calcule automatiquement le `--hero-size` le plus adapté à la largeur de chaque langue par mesure sur canvas hors écran et programmation dynamique. Les caractères pleine largeur chinois ont une taille minimale de 16 pixels, un maximum de 22 pixels en écran réduit et de 26 pixels en écran large, et les phrases courtes sont alignées par l'espacement intercaractère.

Lorsque le titre doit suivre le mouvement de l'icône, utiliser la structure de titre du [logotype 3D](../../../Word3d/i18n/zh/README.md). L'image statique de repli est transmise par JS depuis [Stage3d](../../../Stage3d/i18n/zh/README.md) et montée à la demande. Le [texte 3D](../../../Text3d/i18n/zh/README.md) trace les contours dans l'ordre de lecture et applique la couleur en synchronisation avec le logotype. Effets dynamiques désactivés, le texte d'origine s'affiche.
