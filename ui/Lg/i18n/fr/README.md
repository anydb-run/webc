# Matériau de base en verre liquide et jetons de design

Fournit des jetons de variables CSS unifiés pour tout le site via `:root`, ainsi que la classe `.Lg` de surface en verre liquide semi-transparent, permettant à l'hôte de personnaliser le thème et la largeur de page en un clic en écrasant les variables.

## Points clés d'intégration

Importez `./ui/Lg/_.js` dans l'entrée du composant utilisant la matière en verre. Appliquez directement la classe `Lg` au conteneur, ou référencez les variables ci-dessous dans les styles du composant. La surcharge du thème s'applique au conteneur correspondant, sans qu'il soit nécessaire d'enregistrer de rappel JavaScript.

## Exemple d'utilisation

```js
const panel = $div('Lg')
```

## Icônes génériques

Utilisez `mask-image` pour référencer `--ico-chevron` (flèche en zigzag), `--ico-check` (coche) ou `--ico-clear` (suppression circulaire), et employez `currentColor` pour suivre la couleur du texte. La flèche en zigzag pointe par défaut vers la droite. Définissez `scale var(--ico-forward-x) 1` pour indiquer un aller, et `scale var(--ico-back-x) 1` pour indiquer un retour. La direction suit le conteneur le plus proche portant `dir="rtl"` ou `dir="ltr"`.

## Variables et styles intégrés

- Jetons de couleur : `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Dégradés de surface et texture des titres : `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, ainsi que les dégradés réutilisables définis de manière centralisée `--bg-ctl` (surface vitrée des boutons/sélecteurs), `--bg-err` (rouge d'alerte), `--bg-hint` (teinture claire de la couleur thématique), `--bg-lift`/`--bg-lift-hot` (surfaces claires surélevées et au survol), `--bg-code` (fond du code) ; les composants les invoquent directement via `var(--bg-*)`, sans plus définir de dégradé de repli pour chacun
- Jetons de mise en page et de rythme : `--w-max` (largeur maximale globale du conteneur, par défaut `1360px`), `--pad-x` (`24px` sur bureau / `16px` sur mobile), `--sp-sec` (espace blanc au-dessus des titres de section : `16px` / `14px` sur mobile), `--nav-top` (décalage supérieur de la barre latérale épinglée : `68px`, passant automatiquement à `16px` dans l'état réduit `:root.NavHide`)
- `.Lg` fournit un fond en verre dépoli semi-transparent, une fine bordure et un reflet en partie haute.
- `.LgPanel` fournit la bordure, l'ombre et les contraintes de taille de la fenêtre pour le menu déroulant. `.LgOption` utilise Flex pour aligner le nom de l'option et le texte d'accompagnement dans des colonnes distinctes.
- `.LgEllipsis` affiche sous forme de points de suspension un texte sur une seule ligne qui dépasse la largeur disponible. Dans un conteneur Flex imbriqué, définissez `min-width: 0` sur l'élément parent devant être rétréci.
