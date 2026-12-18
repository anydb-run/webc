# Matériau de base en verre liquide et jetons de design

Fournit des jetons de variables CSS unifiés pour tout le site via `:root`, ainsi que la classe `.Lg` de surface en verre liquide semi-transparent, permettant à l'hôte de personnaliser le thème et la largeur de page en un clic en écrasant les variables.

## Exemple d'utilisation

```js
const panel = $div('Lg')
```

## Variables et styles intégrés

- Jetons de couleur : `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Dégradés de surface et texture des titres : `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, ainsi que les dégradés réutilisables définis de manière centralisée `--bg-ctl` (surface vitrée des boutons/sélecteurs), `--bg-err` (rouge d'alerte), `--bg-hint` (teinture claire de la couleur thématique), `--bg-lift`/`--bg-lift-hot` (surfaces claires surélevées et au survol), `--bg-code` (fond du code) ; les composants les invoquent directement via `var(--bg-*)`, sans plus définir de dégradé de repli pour chacun
- Jetons de mise en page et de rythme : `--w-max` (largeur maximale globale du conteneur, par défaut `1360px`), `--pad-x` (`24px` sur bureau / `16px` sur mobile), `--sp-sec` (espace blanc au-dessus des titres de section : `16px` / `14px` sur mobile), `--nav-top` (décalage supérieur de la barre latérale épinglée : `68px`, passant automatiquement à `16px` dans l'état réduit `:root.NavHide`)
- Classe de style `.Lg` : fond en verre dépoli semi-transparent, fine bordure et reflet intérieur supérieur
